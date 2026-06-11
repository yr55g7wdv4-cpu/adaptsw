import { NextResponse } from "next/server";
import OpenAI from "openai";
import { createClient } from "@/lib/supabase/server";
import { documentDefinitions } from "@/lib/document-center-data";

export async function POST(request: Request) {
  try {
    const supabase = await createClient();
    const {
      data: { user },
      error: userError
    } = await supabase.auth.getUser();

    if (userError || !user) {
      return NextResponse.json({ error: "Sign in to draft documents." }, { status: 401 });
    }

    const body = await request.json();
    const definition = documentDefinitions.find((item) => item.id === body.documentId);

    if (!definition) {
      return NextResponse.json({ error: "Unknown document type." }, { status: 400 });
    }

    if (!process.env.OPENAI_API_KEY) {
      return NextResponse.json({ error: "OPENAI_API_KEY is not configured." }, { status: 500 });
    }

    const values = body.values ?? {};
    const input = Object.entries(values)
      .map(([key, value]) => `${key}: ${value}`)
      .join("\n");

    const client = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });
    const response = await client.chat.completions.create({
      model: process.env.OPENAI_MODEL ?? "gpt-4.1-mini",
      temperature: 0.2,
      messages: [
        {
          role: "system",
          content: [
            "You draft de-identified social work documents for educational and professional support.",
            "Do not include names, dates of birth, IDs, addresses, phone numbers, email addresses, or other identifying information about students, clients, families, staff, or caregivers.",
            "Do not imply this is an EHR, client record, diagnosis, legal advice, or official determination.",
            "Use clear professional headings and editable draft language."
          ].join(" ")
        },
        {
          role: "user",
          content: [
            `Draft a ${definition.title}.`,
            `Category: ${definition.category}.`,
            `Purpose: ${definition.purpose}.`,
            `Required headings: ${definition.sections.join(", ")}.`,
            "Use only the de-identified information below. If information is missing, include neutral placeholders such as [add de-identified summary].",
            "",
            input
          ].join("\n")
        }
      ]
    });

    const content = response.choices[0]?.message?.content?.trim();

    if (!content) {
      return NextResponse.json({ error: "No draft was returned." }, { status: 502 });
    }

    return NextResponse.json({ content });
  } catch (error) {
    const message = error instanceof Error ? error.message : "Document drafting failed.";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
