import { NextResponse } from "next/server";
import { createClient } from "@/lib/supabase/server";

export async function GET() {
  const supabase = await createClient();
  const {
    data: { user },
    error: userError
  } = await supabase.auth.getUser();

  if (userError || !user) {
    return NextResponse.json({ error: "Sign in to view session plans." }, { status: 401 });
  }

  const { data, error } = await supabase
    .from("session_plans")
    .select("id,age,grade,concerns,needs,generated_plan,created_at")
    .eq("user_id", user.id)
    .order("created_at", { ascending: false });

  if (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }

  return NextResponse.json({
    sessionPlans: (data ?? []).map((plan) => ({
      id: plan.id,
      age: plan.age,
      grade: plan.grade,
      concerns: plan.concerns,
      presenting_problem: plan.concerns,
      treatment_goal: plan.needs,
      generated_plan: plan.generated_plan,
      created_at: plan.created_at
    }))
  });
}

export async function POST(request: Request) {
  const supabase = await createClient();
  const {
    data: { user },
    error: userError
  } = await supabase.auth.getUser();

  if (userError || !user) {
    return NextResponse.json({ error: "Sign in to save session plans." }, { status: 401 });
  }

  const body = await request.json();
  const values = body.values ?? {};
  const generatedPlan = String(body.generatedPlan ?? "").trim();

  if (!generatedPlan) {
    return NextResponse.json({ error: "Generate a session plan before saving." }, { status: 400 });
  }

  if (!values.age || !values.grade || !values.concerns || !values.needs) {
    return NextResponse.json({ error: "Age, grade, concerns, and needs are required." }, { status: 400 });
  }

  const age = Number.parseInt(String(values.age), 10);

  if (Number.isNaN(age)) {
    return NextResponse.json({ error: "Age must be a number." }, { status: 400 });
  }

  const { data, error } = await supabase
    .from("session_plans")
    .insert({
      user_id: user.id,
      age,
      grade: values.grade,
      concerns: values.concerns,
      strengths: values.strengths || null,
      needs: values.needs,
      family_challenges: values.familyChallenges || null,
      school_concerns: values.schoolConcerns || null,
      generated_plan: generatedPlan
    })
    .select("id,age,grade,concerns,needs,generated_plan,created_at")
    .single();

  if (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }

  return NextResponse.json({ sessionPlan: data, message: "Session plan saved successfully." });
}
