import { NextResponse } from "next/server";
import { createClient } from "@/lib/supabase/server";

export async function GET() {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) return NextResponse.json({ error: "Sign in to view your library." }, { status: 401 });

  const { data, error } = await supabase
    .from("saved_resources")
    .select("*")
    .eq("user_id", user.id)
    .order("created_at", { ascending: false });

  if (error) return NextResponse.json({ error: error.message }, { status: 500 });
  return NextResponse.json({ resources: data ?? [] });
}

export async function POST(request: Request) {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) return NextResponse.json({ error: "Sign in to save resources." }, { status: 401 });

  const body = await request.json();
  if (!body.title?.trim() || !body.type?.trim() || !body.category?.trim() || !body.sourceTool?.trim()) {
    return NextResponse.json({ error: "Title, type, category, and source tool are required." }, { status: 400 });
  }

  const { data, error } = await supabase.from("saved_resources").insert({
    user_id: user.id,
    title: body.title.trim(),
    type: body.type.trim(),
    category: body.category.trim(),
    tags: Array.isArray(body.tags) ? body.tags.filter(Boolean) : [],
    notes: body.notes?.trim() ?? "",
    content: body.content ?? "",
    file_url: body.fileUrl || null,
    source_tool: body.sourceTool.trim()
  }).select("*").single();

  if (error) return NextResponse.json({ error: error.message }, { status: 500 });
  return NextResponse.json({ resource: data });
}
