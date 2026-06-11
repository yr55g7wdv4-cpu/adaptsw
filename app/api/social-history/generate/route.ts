import { NextResponse } from "next/server";
import OpenAI from "openai";
import { createClient } from "@/lib/supabase/server";
import { prompts } from "@/lib/ai-prompts";

export async function POST(request: Request) {
  try {
    const supabase = await createClient();
    const {
      data: { user },
      error: userError
    } = await supabase.auth.getUser();

    if (userError || !user) {
      return NextResponse.json({ error: "Sign in to generate social histories." }, { status: 401 });
    }

    if (!process.env.OPENAI_API_KEY) {
      return NextResponse.json({ error: "OPENAI_API_KEY is not configured." }, { status: 500 });
    }

    const body = await request.json();
    const values = body.values ?? {};
    const input = Object.entries(values)
      .map(([key, value]) => `${key}: ${value}`)
      .join("\n");

    const client = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });
    const response = await client.chat.completions.create({
      model: process.env.OPENAI_MODEL ?? "gpt-4.1-mini",
      temperature: 0.25,
      messages: [
        { role: "system", content: prompts.socialHistory },
        {
          role: "user",
          content: `Generate a de-identified professional school social work social history report using only the information below. Do not include names, dates of birth, IDs, addresses, phone numbers, email addresses, or other direct identifiers. It must be appropriate for preschool CST evaluations, initial evaluations, annual reviews, and reevaluations.\n\n${input}`
        }
      ]
    });

    const content = response.choices[0]?.message?.content?.trim();

    if (!content) {
      return NextResponse.json({ error: "No generated social history was returned." }, { status: 502 });
    }

    return NextResponse.json({ content });
  } catch (error) {
    const message = error instanceof Error ? error.message : "Social history generation failed.";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
