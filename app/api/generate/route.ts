import { NextResponse } from "next/server";
import OpenAI from "openai";
import { prompts } from "@/lib/ai-prompts";
import { createClient } from "@/lib/supabase/server";

type Tool = keyof typeof prompts;

const toolLabels: Record<Tool, string> = {
  soap: "SOAP note",
  sessionPlanner: "60-minute session plan",
  socialHistory: "CST-ready school social history report",
  iepGoal: "IEP goal",
  fba: "Functional Behavior Assessment",
  bip: "Behavior Intervention Plan",
  evaluationSummary: "Evaluation Summary",
  resourceRecommender: "Resource recommendations"
};

export async function POST(request: Request) {
  try {
    const supabase = await createClient();
    const {
      data: { user },
      error: userError
    } = await supabase.auth.getUser();

    if (userError || !user) {
      return NextResponse.json({ error: "Sign in to generate notes." }, { status: 401 });
    }

    const body = await request.json();
    const tool = body.tool as Tool;

    if (!tool || !prompts[tool]) {
      return NextResponse.json({ error: "Unknown generation tool." }, { status: 400 });
    }

    if (!process.env.OPENAI_API_KEY) {
      return NextResponse.json({ error: "OPENAI_API_KEY is not configured." }, { status: 500 });
    }

    const client = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });
    const input = Object.entries(body.values ?? {})
      .map(([key, value]) => `${key}: ${value}`)
      .join("\n");

    const response = await client.chat.completions.create({
      model: process.env.OPENAI_MODEL ?? "gpt-4.1-mini",
      temperature: 0.25,
      messages: [
        { role: "system", content: prompts[tool] },
        {
          role: "user",
          content: `Draft a de-identified ${toolLabels[tool]} using only the information below. Include clear headings and professional language. Do not include names, dates of birth, IDs, addresses, phone numbers, email addresses, or other direct identifiers for students, clients, or families. Public agency contact information may be included when relevant to resources.\n\n${input}`
        }
      ]
    });

    const content = response.choices[0]?.message?.content?.trim();

    if (!content) {
      return NextResponse.json({ error: "No generated content was returned." }, { status: 502 });
    }

    return NextResponse.json({ content });
  } catch (error) {
    const message = error instanceof Error ? error.message : "Generation failed.";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
