import { NextResponse } from "next/server";
import { createClient } from "@/lib/supabase/server";

export async function GET() {
  const supabase = await createClient();
  const {
    data: { user },
    error: userError
  } = await supabase.auth.getUser();

  if (userError || !user) {
    return NextResponse.json({ error: "Sign in to view dashboard metrics." }, { status: 401 });
  }

  const [notes, sessionPlans, socialHistories, iepGoals, fbas, bips, evaluationSummaries] = await Promise.all([
    supabase.from("documents").select("id", { count: "exact", head: true }).eq("user_id", user.id).eq("document_type", "soap_note"),
    supabase.from("session_plans").select("id", { count: "exact", head: true }).eq("user_id", user.id),
    supabase.from("social_histories").select("id", { count: "exact", head: true }).eq("user_id", user.id),
    supabase.from("iep_goals").select("id", { count: "exact", head: true }).eq("user_id", user.id),
    supabase.from("fbas").select("id", { count: "exact", head: true }).eq("user_id", user.id),
    supabase.from("bips").select("id", { count: "exact", head: true }).eq("user_id", user.id),
    supabase.from("evaluation_summaries").select("id", { count: "exact", head: true }).eq("user_id", user.id)
  ]);

  return NextResponse.json({
    totalDraftsGenerated:
      (notes.count ?? 0) +
      (sessionPlans.count ?? 0) +
      (socialHistories.count ?? 0) +
      (iepGoals.count ?? 0) +
      (fbas.count ?? 0) +
      (bips.count ?? 0) +
      (evaluationSummaries.count ?? 0),
    totalResourcesViewed: 0,
    totalToolkitDownloads: 0
  });
}
