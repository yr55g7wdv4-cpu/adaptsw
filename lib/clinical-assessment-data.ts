export type AssessmentDomain = "Depression" | "Anxiety" | "Suicide Risk" | "Trauma" | "ADHD" | "Autism" | "Behavior";

export type AssessmentResource = {
  id: string;
  domain: AssessmentDomain;
  title: string;
  ageRange: string;
  access: "Downloadable" | "Official Link" | "Licensing Required";
  useCase: string;
  scoring: string;
  interpretation: string;
  officialUrl: string;
  publisher: string;
  notes: string;
  tags: string[];
  scoreRecommendations?: string[];
};

export const assessmentDomains: AssessmentDomain[] = ["Depression", "Anxiety", "Suicide Risk", "Trauma", "ADHD", "Autism", "Behavior"];

export const assessmentResources: AssessmentResource[] = [
  {
    id: "phq-2",
    domain: "Depression",
    title: "PHQ-2",
    ageRange: "Adolescent/adult screening",
    access: "Downloadable",
    useCase: "Brief depression pre-screen when time is limited or as a first step before PHQ-9/PHQ-A.",
    scoring: "Two core mood/anhedonia items are scored 0-3 each; elevated scores generally indicate the need for fuller depression screening.",
    interpretation: "Use as a screener only. Positive results should trigger follow-up assessment, safety review, and referral as appropriate.",
    officialUrl: "https://aidsetc.org/sites/default/files/resources_files/PHQ-2_English.pdf",
    publisher: "AIDS Education and Training Center resource library",
    notes: "Use district/agency procedures for consent, documentation, and emergency response.",
    tags: ["brief screener", "depression", "follow-up"]
  },
  {
    id: "phq-9",
    domain: "Depression",
    title: "PHQ-9",
    ageRange: "Adolescent/adult screening",
    access: "Downloadable",
    useCase: "Depression symptom screening and severity monitoring when a full nine-item tool is appropriate.",
    scoring: "Items are scored 0-3 and summed for a 0-27 severity score; item 9 requires direct safety follow-up when endorsed.",
    interpretation: "Scores support severity bands and monitoring, but do not diagnose by themselves. Always pair with clinical judgment and risk assessment.",
    scoreRecommendations: ["0-4: minimal range; monitor if concerns persist.", "5-9: mild range; consider brief support, watchful waiting, and repeat screening.", "10-14: moderate range; consider active intervention and follow-up assessment.", "15-19: moderately severe range; consider clinical referral/consultation and closer monitoring.", "20-27: severe range; prompt clinical follow-up is recommended. Any item 9 endorsement requires direct safety review."],
    officialUrl: "https://www.nih.gov/node/19946",
    publisher: "National Institutes of Health CDE repository",
    notes: "NIH lists PHQ-9 common data element files and indicates no copyright on the NIH CDE page.",
    tags: ["depression", "severity", "monitoring"]
  },
  {
    id: "phq-a",
    domain: "Depression",
    title: "PHQ-A",
    ageRange: "Adolescents",
    access: "Downloadable",
    useCase: "Adolescent depression screening, especially when irritability, school functioning, and safety need review.",
    scoring: "Items follow the PHQ-style 0-3 frequency scoring approach with adolescent-specific wording and clinical follow-up prompts.",
    interpretation: "Elevated scores require clinical follow-up. Any safety concern requires immediate school/agency crisis procedure.",
    scoreRecommendations: ["Use official PHQ-A scoring and follow-up prompts.", "Elevated depression scores require fuller clinical review, caregiver engagement as appropriate, and safety assessment.", "Any endorsed self-harm/suicide item requires immediate local crisis workflow."],
    officialUrl: "https://www.nimh.nih.gov/research/research-conducted-at-nimh/asq-toolkit-materials/asq-tool/phq-9-modified-for-adolescents-phq-a",
    publisher: "National Institute of Mental Health",
    notes: "Use the official NIMH page rather than reproducing the instrument in AdaptSW.",
    tags: ["adolescent", "depression", "safety"]
  },
  {
    id: "gad-7",
    domain: "Anxiety",
    title: "GAD-7",
    ageRange: "Adolescent/adult screening",
    access: "Downloadable",
    useCase: "Brief anxiety severity screening and progress monitoring.",
    scoring: "Seven items are scored 0-3 and summed for a 0-21 total score; common severity bands are minimal, mild, moderate, and severe.",
    interpretation: "Use scores to guide follow-up, referral, and monitoring. Do not treat the score as a diagnosis.",
    scoreRecommendations: ["0-4: minimal anxiety range; monitor if functional concerns persist.", "5-9: mild range; consider coping supports and repeat screening.", "10-14: moderate range; consider targeted intervention and referral/consultation as appropriate.", "15-21: severe range; consider clinical referral, safety review if relevant, and closer monitoring."],
    officialUrl: "https://www.sbirtoregon.org/wp-content/uploads/GAD-7-english-pdf.pdf",
    publisher: "SBIRT Oregon public screening resource",
    notes: "Confirm local policy before using in school-based workflows.",
    tags: ["anxiety", "severity", "monitoring"]
  },
  {
    id: "scared",
    domain: "Anxiety",
    title: "SCARED",
    ageRange: "Children/adolescents",
    access: "Official Link",
    useCase: "Child anxiety screening with parent and youth versions across anxiety domains.",
    scoring: "Total and subscale scores are reviewed against published cutoffs, including panic/somatic, generalized, separation, social, and school avoidance domains.",
    interpretation: "A positive screen suggests need for fuller evaluation by a qualified clinician and context from multiple informants.",
    scoreRecommendations: ["Use official scoring for the selected parent/youth version.", "Elevated total or subscale scores should guide fuller assessment rather than stand alone.", "School avoidance elevations should be paired with attendance, health, bullying/safety, and caregiver input."],
    officialUrl: "https://www.apta.org/patient-care/evidence-based-practice-resources/test-measures/screen-child-anxiety-related-disorders-scared",
    publisher: "APTA test and measures summary",
    notes: "Link to official or authorized versions; do not embed copied forms in AdaptSW.",
    tags: ["child anxiety", "parent report", "school avoidance"]
  },
  {
    id: "cssrs",
    domain: "Suicide Risk",
    title: "Columbia Suicide Severity Rating Scale Guidance",
    ageRange: "Youth/adult, version-dependent",
    access: "Official Link",
    useCase: "Structured suicide ideation and behavior screening when trained staff and local crisis procedures are in place.",
    scoring: "The Columbia Protocol uses structured ideation and behavior questions to help identify severity and immediacy of risk.",
    interpretation: "Use only within a clear safety workflow. Positive or acute risk indicators require immediate crisis response and supervision.",
    officialUrl: "https://cssrs.columbia.edu/",
    publisher: "The Columbia Lighthouse Project",
    notes: "Use official Columbia materials and training. AdaptSW provides guidance links, not a copied instrument.",
    tags: ["suicide risk", "crisis", "official training"]
  },
  {
    id: "safe-t",
    domain: "Suicide Risk",
    title: "SAFE-T Framework",
    ageRange: "Clinical risk assessment framework",
    access: "Downloadable",
    useCase: "Five-step suicide assessment and triage framework for clinicians.",
    scoring: "Structured framework: identify risk factors, protective factors, suicide inquiry, risk level/intervention, and documentation.",
    interpretation: "Use with trained clinical judgment, supervision, and emergency protocols.",
    officialUrl: "https://library.samhsa.gov/product/SAFE-T-Pocket-Card-Suicide-Assessment-Five-Step-Evaluation-and-Triage-for-Clinicians/sma09-4432",
    publisher: "SAMHSA",
    notes: "Use as a framework; do not store risk information in AdaptSW.",
    tags: ["SAFE-T", "suicide risk", "triage"]
  },
  {
    id: "safety-plan",
    domain: "Suicide Risk",
    title: "Safety Planning Template",
    ageRange: "School/clinical support",
    access: "Downloadable",
    useCase: "Printable planning prompt for warning signs, coping, supports, environmental safety, and emergency contacts.",
    scoring: "No score. This is a support-planning template, not a screening instrument.",
    interpretation: "Complete outside AdaptSW using approved school/agency workflows. Do not enter identifying details into AdaptSW.",
    officialUrl: "https://988lifeline.org/",
    publisher: "AdaptSW printable template with 988 reference",
    notes: "Use local crisis policies and emergency procedures.",
    tags: ["safety planning", "988", "template"]
  },
  {
    id: "aces",
    domain: "Trauma",
    title: "ACEs",
    ageRange: "Adolescent/adult history context",
    access: "Downloadable",
    useCase: "Population-health and trauma exposure context; should not be used as a stand-alone clinical decision tool.",
    scoring: "ACE exposure counts are often summed, but score-only interpretation can miss context, culture, protective factors, and current safety.",
    interpretation: "Use trauma-informed, nonjudgmental practice. Avoid using ACE score as a deterministic risk label.",
    officialUrl: "https://www.cdc.gov/violenceprevention/aces/about.html",
    publisher: "CDC-Kaiser ACE Study resources",
    notes: "CDC states original ACE Study questionnaires are not copyrighted and have no fees for use.",
    tags: ["trauma", "adversity", "protective factors"]
  },
  {
    id: "child-trauma-screen",
    domain: "Trauma",
    title: "Child Trauma Screening Resources",
    ageRange: "Children/adolescents",
    access: "Official Link",
    useCase: "Trauma exposure and symptom screening resources for child-serving settings.",
    scoring: "Scoring depends on the selected trauma screen. Follow the official tool instructions.",
    interpretation: "Positive screens should lead to trauma-informed follow-up, caregiver engagement, and qualified clinical referral when indicated.",
    officialUrl: "https://www.nctsn.org/treatments-and-practices/screening-and-assessment/nctsn-resources",
    publisher: "National Child Traumatic Stress Network",
    notes: "NCTSN provides implementation guidance and links to child trauma screening resources.",
    tags: ["child trauma", "NCTSN", "screening"]
  },
  {
    id: "vanderbilt",
    domain: "ADHD",
    title: "Vanderbilt",
    ageRange: "Children, commonly 6-12",
    access: "Official Link",
    useCase: "ADHD symptom and impairment rating using parent and teacher informants.",
    scoring: "Includes symptom counts and impairment ratings; scoring instructions differ by version.",
    interpretation: "Use as part of a comprehensive ADHD evaluation, including cross-setting impairment and clinical review.",
    scoreRecommendations: ["Review symptom counts and impairment ratings using official instructions.", "Compare parent and teacher reports for cross-setting patterns.", "Use rating scales alongside observations, academic impact, health/developmental information through proper channels, and clinical judgment."],
    officialUrl: "https://nichq.org/downloadable/nichq-vanderbilt-assessment-scales/",
    publisher: "NICHQ / AAP",
    notes: "NICHQ offers the first edition free; newer editions may require AAP purchase/licensing.",
    tags: ["ADHD", "parent", "teacher"]
  },
  {
    id: "snap-iv",
    domain: "ADHD",
    title: "SNAP-IV",
    ageRange: "Children/adolescents",
    access: "Official Link",
    useCase: "ADHD symptom rating with parent and teacher forms.",
    scoring: "Common versions use 0-3 item ratings with subscale averages or totals; follow the official form instructions.",
    interpretation: "Use with clinical judgment, school observations, impairment data, and medical/behavioral health evaluation.",
    officialUrl: "https://www.ohsu.edu/sites/default/files/2022-01/SNAP_ADHD_Rating_Scale.pdf",
    publisher: "OHSU hosted SNAP-IV resource",
    notes: "Link to source materials rather than embedding copied scale text.",
    tags: ["ADHD", "rating scale", "teacher"]
  },
  {
    id: "mchat",
    domain: "Autism",
    title: "M-CHAT-R/F",
    ageRange: "Toddlers, 16-30 months",
    access: "Official Link",
    useCase: "Autism screening for toddlers with follow-up interview workflow.",
    scoring: "Risk scoring is based on the official M-CHAT-R/F algorithm and follow-up interview when indicated.",
    interpretation: "A positive screen indicates need for follow-up and possible referral; it is not a diagnosis.",
    officialUrl: "https://www.mchatscreen.com/",
    publisher: "Official M-CHAT site",
    notes: "Use official M-CHAT-R/F materials and permissions. Do not reproduce the instrument here.",
    tags: ["autism", "toddler", "early screening"]
  },
  {
    id: "autism-resource-center",
    domain: "Autism",
    title: "Autism Resource Center",
    ageRange: "School-age support",
    access: "Downloadable",
    useCase: "School social work resource hub for referral planning, family supports, and educational consultation.",
    scoring: "No score. This is a resource/referral support center.",
    interpretation: "Use to organize next steps after concerns are identified, not to diagnose autism.",
    officialUrl: "https://www.cdc.gov/autism/",
    publisher: "CDC autism resources",
    notes: "Pair with state and district procedures for evaluation/referral.",
    tags: ["autism", "resources", "referral"]
  },
  {
    id: "psc-17",
    domain: "Behavior",
    title: "PSC-17",
    ageRange: "Children/adolescents",
    access: "Downloadable",
    useCase: "Brief psychosocial screener covering internalizing, attention, and externalizing concerns.",
    scoring: "Items are scored 0-2 and summed for total and subscale scores; published cutoffs support follow-up decisions.",
    interpretation: "Positive scores suggest need for additional assessment and support planning, not diagnosis.",
    scoreRecommendations: ["Review total and subscale scores using official PSC guidance.", "Internalizing, attention, or externalizing elevations should guide follow-up questions and referral planning.", "Pair score review with strengths, functioning, caregiver/teacher input, and risk screening when indicated."],
    officialUrl: "https://www.massgeneral.org/psychiatry/treatments-and-services/pediatric-symptom-checklist/",
    publisher: "Massachusetts General Hospital PSC resources",
    notes: "Use official PSC guidance and any local consent/release procedures.",
    tags: ["behavior", "universal screener", "attention"]
  },
  {
    id: "sdq",
    domain: "Behavior",
    title: "SDQ",
    ageRange: "Ages 2-18, version-dependent",
    access: "Licensing Required",
    useCase: "Strengths and Difficulties Questionnaire for emotional symptoms, conduct, hyperactivity/inattention, peer relations, and prosocial behavior.",
    scoring: "Use official SDQ scoring tools, version-specific norms, and authorized forms.",
    interpretation: "Interpret by age/version and informant. Do not use as the sole basis for diagnosis or eligibility decisions.",
    officialUrl: "https://sdqpro.org/",
    publisher: "Youthinmind / SDQpro",
    notes: "Link to official publisher because permissions and scoring resources are controlled by the SDQ source.",
    tags: ["behavior", "SDQ", "publisher"]
  }
];

export const decisionSupportPrompts = [
  "Use PHQ-2/PHQ-9/PHQ-A when depression concerns, withdrawal, irritability, low motivation, or persistent sadness are primary.",
  "Use GAD-7 or SCARED when worry, avoidance, somatic complaints, panic-like symptoms, or school refusal may be anxiety-related.",
  "Use C-SSRS/SAFE-T guidance and immediate local crisis procedures when any suicide risk, self-harm concern, or safety statement is present.",
  "Use trauma screening resources when there is known exposure, sudden behavior change after an event, intrusive memories, avoidance, hyperarousal, grief, or child welfare involvement.",
  "Use Vanderbilt/SNAP-IV when ADHD concerns require parent and teacher input across settings.",
  "Use M-CHAT-R/F only for the intended toddler age range; use autism resource guidance for referral pathways and school consultation outside that range.",
  "Use PSC-17/SDQ-style tools for broad behavior and psychosocial screening when the concern is not yet clearly depression, anxiety, ADHD, trauma, or autism."
];

export const interviewForms = [
  {
    title: "Parent/Caregiver Interview Form",
    prompts: ["Primary concern in caregiver words", "Strengths and protective factors", "Home routines and recent changes", "Sleep, appetite, health, and stressors", "Prior supports or evaluations", "Safety or crisis concerns requiring immediate action"]
  },
  {
    title: "Teacher Interview Form",
    prompts: ["Observable school concern", "Settings where concern is strongest", "Academic, peer, attendance, and behavior impact", "Strategies already tried", "What helps the student succeed", "Urgent safety or supervision concerns"]
  },
  {
    title: "School Social Work Assessment Planning Tool",
    prompts: ["Reason for referral", "Assessment domain to screen first", "Informants needed", "Consent/procedure reminders", "Referral pathways", "Progress monitoring plan"]
  }
];
