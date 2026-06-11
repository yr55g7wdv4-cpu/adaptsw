import { NextResponse } from "next/server";
import { createClient } from "@/lib/supabase/server";

export async function GET() {
  const supabase = await createClient();
  const {
    data: { user },
    error: userError
  } = await supabase.auth.getUser();

  if (userError || !user) {
    return NextResponse.json({ error: "Sign in to view documents." }, { status: 401 });
  }

  const { data, error } = await supabase
    .from("documents")
    .select("id,title,document_type,content,created_at")
    .eq("user_id", user.id)
    .eq("document_type", "soap_note")
    .order("created_at", { ascending: false });

  if (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }

  return NextResponse.json({ documents: data ?? [] });
}

export async function POST(request: Request) {
  const supabase = await createClient();
  const {
    data: { user },
    error: userError
  } = await supabase.auth.getUser();

  if (userError || !user) {
    return NextResponse.json({ error: "Sign in to save documents." }, { status: 401 });
  }

  const body = await request.json();
  const { title, documentType, content, input } = body;

  if (!title || !documentType || !content) {
    return NextResponse.json({ error: "Title, document type, and content are required." }, { status: 400 });
  }

  const { data, error } = await supabase
    .from("documents")
    .insert({
      user_id: user.id,
      title,
      document_type: documentType,
      content,
      input
    })
    .select("id,title,document_type,content,created_at")
    .single();

  if (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }

  return NextResponse.json({ document: data });
}
