import { NextResponse } from "next/server";
import { createClient } from "@/lib/supabase/server";

export async function GET() {
  const supabase = await createClient();
  const {
    data: { user },
    error: userError
  } = await supabase.auth.getUser();

  if (userError || !user) {
    return NextResponse.json({ error: "Sign in to view IEP goals." }, { status: 401 });
  }

  const { data, error } = await supabase
    .from("iep_goals")
    .select("id,student_name,student_age,grade,diagnosis,presenting_concern,current_level_of_performance,goal_area,generated_goal,created_at")
    .eq("user_id", user.id)
    .order("created_at", { ascending: false });

  if (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }

  return NextResponse.json({ iepGoals: data ?? [] });
}

export async function POST(request: Request) {
  const supabase = await createClient();
  const {
    data: { user },
    error: userError
  } = await supabase.auth.getUser();

  if (userError || !user) {
    return NextResponse.json({ error: "Sign in to save IEP goals." }, { status: 401 });
  }

  const body = await request.json();
  const values = body.values ?? {};
  const generatedGoal = String(body.generatedContent ?? "").trim();

  if (!generatedGoal) {
    return NextResponse.json({ error: "Generate an IEP goal before saving." }, { status: 400 });
  }

  if (!values.age || !values.grade || !values.goalArea) {
    return NextResponse.json({ error: "Age, grade, and goal area are required." }, { status: 400 });
  }

  const age = values.age ? Number.parseInt(String(values.age), 10) : null;

  if (values.age && Number.isNaN(age)) {
    return NextResponse.json({ error: "Age must be a number." }, { status: 400 });
  }

  const { data, error } = await supabase
    .from("iep_goals")
    .insert({
      user_id: user.id,
      student_name: `Age ${values.age}, ${values.grade}`,
      student_age: age,
      grade: values.grade,
      diagnosis: values.eligibilityOrDiagnosis || null,
      presenting_concern: values.concerns || null,
      current_level_of_performance: values.currentLevelOfPerformance || null,
      goal_area: values.goalArea,
      generated_goal: generatedGoal
    })
    .select("id,student_name,student_age,grade,diagnosis,presenting_concern,current_level_of_performance,goal_area,generated_goal,created_at")
    .single();

  if (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }

  return NextResponse.json({ iepGoal: data, message: "IEP goal saved successfully." });
}
