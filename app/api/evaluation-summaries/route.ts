import { NextResponse } from "next/server";
import { createClient } from "@/lib/supabase/server";

export async function GET() {
  const supabase = await createClient();
  const {
    data: { user },
    error: userError
  } = await supabase.auth.getUser();

  if (userError || !user) {
    return NextResponse.json({ error: "Sign in to view evaluation summaries." }, { status: 401 });
  }

  const { data, error } = await supabase
    .from("evaluation_summaries")
    .select("id,student_name,age,grade,school,reason_for_evaluation,eligibility_category_being_considered,generated_summary,created_at")
    .eq("user_id", user.id)
    .order("created_at", { ascending: false });

  if (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }

  return NextResponse.json({ evaluationSummaries: data ?? [] });
}

export async function POST(request: Request) {
  const supabase = await createClient();
  const {
    data: { user },
    error: userError
  } = await supabase.auth.getUser();

  if (userError || !user) {
    return NextResponse.json({ error: "Sign in to save evaluation summaries." }, { status: 401 });
  }

  const body = await request.json();
  const values = body.values ?? {};
  const generatedSummary = String(body.generatedContent ?? "").trim();

  if (!generatedSummary) {
    return NextResponse.json({ error: "Generate an evaluation summary before saving." }, { status: 400 });
  }

  if (!values.age || !values.grade || !values.reasonForEvaluation) {
    return NextResponse.json({ error: "Age, grade, and reason for evaluation are required." }, { status: 400 });
  }

  const age = values.age ? Number.parseInt(String(values.age), 10) : null;

  if (values.age && Number.isNaN(age)) {
    return NextResponse.json({ error: "Age must be a number." }, { status: 400 });
  }

  const { data, error } = await supabase
    .from("evaluation_summaries")
    .insert({
      user_id: user.id,
      student_name: `Age ${values.age}, ${values.grade}`,
      age,
      grade: values.grade || null,
      school: null,
      reason_for_evaluation: values.reasonForEvaluation,
      academic_findings: values.academicFindings || null,
      behavioral_findings: values.behavioralFindings || null,
      social_emotional_findings: values.socialEmotionalFindings || null,
      parent_input: values.caregiverInput || values.familyChallenges || null,
      teacher_input: values.teacherInput || null,
      assessment_results: values.assessmentResults || null,
      attendance_concerns: values.attendanceConcerns || null,
      strengths: values.strengths || null,
      needs: values.needs || null,
      eligibility_category_being_considered: values.eligibilityCategoryBeingConsidered || null,
      recommendations_requested: values.recommendationsRequested || null,
      generated_summary: generatedSummary
    })
    .select("id,student_name,age,grade,school,reason_for_evaluation,eligibility_category_being_considered,generated_summary,created_at")
    .single();

  if (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }

  return NextResponse.json({ evaluationSummary: data, message: "Evaluation summary saved successfully." });
}
