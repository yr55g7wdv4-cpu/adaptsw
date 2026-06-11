import { NextResponse } from "next/server";
import { createClient } from "@/lib/supabase/server";

export async function GET() {
  const supabase = await createClient();
  const {
    data: { user },
    error: userError
  } = await supabase.auth.getUser();

  if (userError || !user) {
    return NextResponse.json({ error: "Sign in to view FBAs." }, { status: 401 });
  }

  const { data, error } = await supabase
    .from("fbas")
    .select("id,student_name,age,grade,school,target_behavior,setting_location,hypothesized_function,generated_fba,created_at")
    .eq("user_id", user.id)
    .order("created_at", { ascending: false });

  if (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }

  return NextResponse.json({ fbas: data ?? [] });
}

export async function POST(request: Request) {
  const supabase = await createClient();
  const {
    data: { user },
    error: userError
  } = await supabase.auth.getUser();

  if (userError || !user) {
    return NextResponse.json({ error: "Sign in to save FBAs." }, { status: 401 });
  }

  const body = await request.json();
  const values = body.values ?? {};
  const generatedFba = String(body.generatedContent ?? "").trim();

  if (!generatedFba) {
    return NextResponse.json({ error: "Generate an FBA before saving." }, { status: 400 });
  }

  if (!values.age || !values.grade || !values.targetBehavior) {
    return NextResponse.json({ error: "Age, grade, and target behavior are required." }, { status: 400 });
  }

  const age = values.age ? Number.parseInt(String(values.age), 10) : null;

  if (values.age && Number.isNaN(age)) {
    return NextResponse.json({ error: "Age must be a number." }, { status: 400 });
  }

  const { data, error } = await supabase
    .from("fbas")
    .insert({
      user_id: user.id,
      student_name: `Age ${values.age}, ${values.grade}`,
      age,
      grade: values.grade || null,
      school: null,
      diagnosis_disability: values.eligibilityOrDiagnosis || null,
      target_behavior: values.targetBehavior,
      setting_location: values.settingLocation || null,
      antecedents_triggers: values.antecedentsTriggers || null,
      consequences_responses: values.consequencesResponses || null,
      frequency: values.frequency || null,
      duration: values.duration || null,
      intensity: values.intensity || null,
      current_interventions_tried: values.currentInterventionsTried || null,
      strengths_protective_factors: values.strengths || null,
      hypothesized_function: values.hypothesizedFunction || null,
      generated_fba: generatedFba
    })
    .select("id,student_name,age,grade,school,target_behavior,setting_location,hypothesized_function,generated_fba,created_at")
    .single();

  if (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }

  return NextResponse.json({ fba: data, message: "FBA saved successfully." });
}
