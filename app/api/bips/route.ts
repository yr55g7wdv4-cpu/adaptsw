import { NextResponse } from "next/server";
import { createClient } from "@/lib/supabase/server";

export async function GET() {
  const supabase = await createClient();
  const {
    data: { user },
    error: userError
  } = await supabase.auth.getUser();

  if (userError || !user) {
    return NextResponse.json({ error: "Sign in to view BIPs." }, { status: 401 });
  }

  const { data, error } = await supabase
    .from("bips")
    .select("id,student_name,age,grade,target_behavior,function_of_behavior,replacement_behavior,generated_bip,created_at")
    .eq("user_id", user.id)
    .order("created_at", { ascending: false });

  if (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }

  return NextResponse.json({ bips: data ?? [] });
}

export async function POST(request: Request) {
  const supabase = await createClient();
  const {
    data: { user },
    error: userError
  } = await supabase.auth.getUser();

  if (userError || !user) {
    return NextResponse.json({ error: "Sign in to save BIPs." }, { status: 401 });
  }

  const body = await request.json();
  const values = body.values ?? {};
  const generatedBip = String(body.generatedContent ?? "").trim();

  if (!generatedBip) {
    return NextResponse.json({ error: "Generate a BIP before saving." }, { status: 400 });
  }

  if (!values.age || !values.grade || !values.targetBehavior) {
    return NextResponse.json({ error: "Age, grade, and target behavior are required." }, { status: 400 });
  }

  const age = values.age ? Number.parseInt(String(values.age), 10) : null;

  if (values.age && Number.isNaN(age)) {
    return NextResponse.json({ error: "Age must be a number." }, { status: 400 });
  }

  const { data, error } = await supabase
    .from("bips")
    .insert({
      user_id: user.id,
      student_name: `Age ${values.age}, ${values.grade}`,
      age,
      grade: values.grade || null,
      target_behavior: values.targetBehavior,
      function_of_behavior: values.functionOfBehavior || null,
      replacement_behavior: values.replacementBehavior || null,
      prevention_strategies: values.preventionStrategies || null,
      reinforcement_plan: values.reinforcementPlan || null,
      staff_response: values.staffResponse || null,
      crisis_safety_plan: values.crisisSafetyPlan || null,
      data_collection_method: values.dataCollectionMethod || null,
      generated_bip: generatedBip
    })
    .select("id,student_name,age,grade,target_behavior,function_of_behavior,replacement_behavior,generated_bip,created_at")
    .single();

  if (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }

  return NextResponse.json({ bip: data, message: "BIP saved successfully." });
}
