import { NextResponse } from "next/server";
import OpenAI from "openai";
import { createClient } from "@/lib/supabase/server";

const prompts: Record<string, string> = {
  interventionRecommendations:
    "Generate de-identified school social work recommendations for the question: What should I use? The input contains only grade, concern, and area of need. Include exact headings: Recommended, Why These Tools Fit, How to Use Them This Week, Documentation Note, and Progress Monitoring. Under Recommended, include this exact checklist format: ✓ Anger Thermometer Poster, ✓ Problem Solving Worksheet, ✓ Parent Handout, ✓ Teacher Strategy Guide, ✓ Community Resource, ✓ Intervention Playbook. Do not include names, dates of birth, IDs, addresses, phone numbers, email addresses, or identifying details about students, clients, or families. Public agency contact information may be included only when describing resource directories.",
  socialStory:
    "Write an age-appropriate social story for school use. Include exact headings: Title, Social Story, Practice Statements, Visual/Printable Ideas, and Adult Coaching Notes. Keep it de-identified.",
  parentHandout:
    "Write a parent-friendly handout with practical home steps. Include exact headings: What We Are Seeing, Why This May Happen, Practical Home Strategies, School Connection, When to Ask for Help, and Simple Routine Plan. Keep it de-identified.",
  groupCurriculum:
    "Build a multi-session school counseling curriculum. Include exact headings: Group Overview, Session Sequence, Objectives, Activities, Worksheets, Discussion Prompts, Parent Extension Activity, and Progress Monitoring. Keep it de-identified."
};

export async function POST(request: Request) {
  try {
    const supabase = await createClient();
    const {
      data: { user },
      error: userError
    } = await supabase.auth.getUser();

    if (userError || !user) {
      return NextResponse.json({ error: "Sign in to generate toolkit drafts." }, { status: 401 });
    }

    if (!process.env.OPENAI_API_KEY) {
      return NextResponse.json({ error: "OPENAI_API_KEY is not configured." }, { status: 500 });
    }

    const body = await request.json();
    const kind = String(body.kind ?? "");
    const systemPrompt = prompts[kind];

    if (!systemPrompt) {
      return NextResponse.json({ error: "Unknown toolkit generator." }, { status: 400 });
    }

    const input = Object.entries(body.values ?? {})
      .map(([key, value]) => `${key}: ${value}`)
      .join("\n");

    const client = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });
    const response = await client.chat.completions.create({
      model: process.env.OPENAI_MODEL ?? "gpt-4.1-mini",
      temperature: 0.25,
      messages: [
        { role: "system", content: systemPrompt },
        {
          role: "user",
          content: `Use only the de-identified information below. Do not infer private details or include identifying information.\n\n${input}`
        }
      ]
    });

    const content = response.choices[0]?.message?.content?.trim();

    if (!content) {
      return NextResponse.json({ error: "No toolkit draft was returned." }, { status: 502 });
    }

    return NextResponse.json({ content });
  } catch (error) {
    const message = error instanceof Error ? error.message : "Toolkit generation failed.";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
