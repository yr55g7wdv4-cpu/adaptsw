import { NextResponse } from "next/server";
import { createClient } from "@/lib/supabase/server";

export async function GET() {
  const supabase = await createClient();
  const {
    data: { user },
    error: userError
  } = await supabase.auth.getUser();

  if (userError || !user) {
    return NextResponse.json({ error: "Sign in to view social histories." }, { status: 401 });
  }

  const { data, error } = await supabase
    .from("social_histories")
    .select("id,student_name,age,grade,reason_for_referral,generated_report,created_at")
    .eq("user_id", user.id)
    .order("created_at", { ascending: false });

  if (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }

  return NextResponse.json({ socialHistories: data ?? [] });
}

export async function POST(request: Request) {
  const supabase = await createClient();
  const {
    data: { user },
    error: userError
  } = await supabase.auth.getUser();

  if (userError || !user) {
    return NextResponse.json({ error: "Sign in to save social histories." }, { status: 401 });
  }

  const body = await request.json();
  const values = body.values ?? {};
  const generatedReport = String(body.generatedContent ?? "").trim();

  if (!generatedReport) {
    return NextResponse.json({ error: "Generate a social history before saving." }, { status: 400 });
  }

  if (!values.age || !values.grade || !values.concerns || !values.reasonForReferral) {
    return NextResponse.json({ error: "Age, grade, concerns, and reason for referral are required." }, { status: 400 });
  }

  const age = values.age ? Number.parseInt(String(values.age), 10) : null;

  if (values.age && Number.isNaN(age)) {
    return NextResponse.json({ error: "Age must be a number." }, { status: 400 });
  }

  const { data, error } = await supabase
    .from("social_histories")
    .insert({
      user_id: user.id,
      student_name: `Age ${values.age}, ${values.grade}`,
      age,
      grade: values.grade || null,
      parent_guardian_concerns: values.concerns || null,
      family_home_background: values.familyChallenges || null,
      developmental_history: values.developmentalHistory || null,
      medical_mental_health_history: values.medicalMentalHealthHistory || null,
      academic_concerns: values.schoolConcerns || null,
      behavioral_social_emotional_concerns: values.needs || null,
      attendance_concerns: values.schoolConcerns || null,
      strengths: values.strengths || null,
      services_interventions_tried: values.servicesInterventionsTried || null,
      reason_for_referral: values.reasonForReferral,
      generated_report: generatedReport
    })
    .select("id,student_name,age,grade,reason_for_referral,generated_report,created_at")
    .single();

  if (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }

  return NextResponse.json({ socialHistory: data, message: "Social history saved successfully." });
}
