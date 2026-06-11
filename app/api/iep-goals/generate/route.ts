import { NextResponse } from "next/server";
import OpenAI from "openai";
import { prompts } from "@/lib/ai-prompts";
import { createClient } from "@/lib/supabase/server";

export async function POST(request: Request) {
  try {
    const supabase = await createClient();
    const {
      data: { user },
      error: userError
    } = await supabase.auth.getUser();

    if (userError || !user) {
      return NextResponse.json({ error: "Sign in to generate IEP goals." }, { status: 401 });
    }

    if (!process.env.OPENAI_API_KEY) {
      return NextResponse.json({ error: "OPENAI_API_KEY is not configured." }, { status: 500 });
    }

    const body = await request.json();
    const input = Object.entries(body.values ?? {})
      .map(([key, value]) => `${key}: ${value}`)
      .join("\n");

    const client = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });
    const response = await client.chat.completions.create({
      model: process.env.OPENAI_MODEL ?? "gpt-4.1-mini",
      temperature: 0.25,
      messages: [
        { role: "system", content: prompts.iepGoal },
        {
          role: "user",
          content: `Generate a de-identified measurable school social work IEP goal using only the information below. Do not include names, dates of birth, IDs, addresses, phone numbers, email addresses, or other direct identifiers. Include an annual measurable goal, short-term objectives/benchmarks, baseline statement, measurement method, mastery criteria, frequency of data collection, suggested accommodations, teacher supports, and parent supports.\n\n${input}`
        }
      ]
    });

    const content = response.choices[0]?.message?.content?.trim();

    if (!content) {
      return NextResponse.json({ error: "No generated IEP goal was returned." }, { status: 502 });
    }

    return NextResponse.json({ content });
  } catch (error) {
    const message = error instanceof Error ? error.message : "IEP goal generation failed.";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
