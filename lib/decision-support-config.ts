import type { BankCard } from "@/components/searchable-resource-bank";

export const gradeBandOptions = ["Pre-K", "Elementary", "Middle School", "High School"];
export const severityOptions = ["Mild", "Moderate", "Severe"];
export const riskLevelOptions = ["No known current risk", "Low", "Moderate", "High", "Imminent or crisis concern"];
export const interventionSettingOptions = ["School", "IIC", "Outpatient", "Home", "Crisis"];
export const settingOptions = ["Classroom", "Counseling", "Lunch/recess", "Transitions", "Bus", "Home-school", "Schoolwide"];
export const interventionConcernFilters = [
  "ADHD",
  "Anxiety",
  "Depression",
  "Autism",
  "Trauma",
  "ODD/defiance",
  "School refusal",
  "Aggression",
  "Social skills",
  "Emotional regulation",
  "Grief",
  "Substance use",
  "Suicidal ideation/self-harm"
];
export const meetingTypes = ["Referral meeting", "Evaluation planning meeting", "Eligibility meeting", "IEP meeting", "Annual review", "Reevaluation", "Re-entry meeting", "Parent conference"];

export const relatedDecisionResources = [
  { href: "/toolkit-library", label: "Toolkit Library", description: "Poster, worksheet, and handout matches." },
  { href: "/intervention-playbooks", label: "Intervention Playbooks", description: "Warning signs, interview prompts, and support plans." },
  { href: "/goal-bank", label: "Goal Bank", description: "Sample goals and measurement ideas." },
  { href: "/accommodation-bank", label: "Accommodation Bank", description: "Classroom, testing, behavior, and communication supports." }
];

export const interventionSections = [
  { title: "Recommended interventions", items: ["Start with a focused intervention bundle for {concern}: one relationship-based support, one skill-building routine, one environmental adjustment, and one progress-monitoring measure.", "For {severity} severity in {setting}, keep the first plan narrow enough to implement consistently for 2-4 weeks before adding more supports.", "Use the selected filter areas ({filters}) to choose matching tools from the Resource Library, Intervention Playbooks, Assessment Center, and School or Clinical Toolkit."] },
  { title: "Why this intervention fits", items: ["The plan connects the presenting concern to observable needs, known strengths, setting demands, and family/school barriers rather than relying only on {diagnosis}.", "If the concern appears across settings, coordinate school, caregiver, and clinical supports while keeping AdaptSW entries de-identified.", "If the concern is setting-specific, begin by adjusting expectations, routines, adult response patterns, and skill prompts in that setting."] },
  { title: "Evidence-informed rationale", items: ["Use predictable routines, explicit skill instruction, reinforcement of replacement behavior, caregiver/school collaboration, and measurement-based review.", "For anxiety, trauma, grief, or depression filters, prioritize emotional safety, gradual exposure or re-engagement when appropriate, coping skills, connection, and referral pathways.", "For ADHD, autism, executive functioning, ODD/defiance, aggression, and social-skills filters, prioritize antecedent supports, visual structure, replacement skills, reinforcement, and adult consistency."] },
  { title: "Session plan", items: ["Opening check-in: identify current feeling, stress level, and one strength or recent success.", "Skill practice: teach or rehearse one coping, problem-solving, self-advocacy, organization, or repair skill related to {concern}.", "Application: role-play the skill in the {setting} context and identify one realistic between-session practice step.", "Close: select progress-monitoring data and confirm the next review date."] },
  { title: "Parent/caregiver strategies", items: ["Share a brief, non-blaming explanation of the skill being taught and the adult response that supports it.", "Suggest one predictable home routine, one reinforcement idea, and one calm script for moments of stress.", "Recommend caregiver follow-up or community referral when needs exceed school-only or session-only support."] },
  { title: "Teacher/school strategies", items: ["Use discreet prompts, visual reminders, chunked directions, planned breaks, preview of changes, and private repair conversations when relevant.", "Select one staff-owned implementation step and one simple data source so the plan is feasible.", "Coordinate with CST/IEP/504/MTSS procedures when concerns affect access, safety, attendance, behavior, or educational progress."] },
  { title: "Progress monitoring method", items: ["Track one primary outcome: frequency, duration, intensity, attendance, assignment completion, coping tool use, repair attempts, or adult rating trends.", "Use baseline-aligned data weekly for severe concerns and every 2-4 weeks for mild/moderate concerns.", "Review whether the intervention was implemented consistently before deciding it did not work."] },
  { title: "Downloadable handouts", items: ["Pair this plan with Anger Thermometer, Problem Solving Worksheet, Coping Skills Menu, Parent Handout, Teacher Strategy Guide, Progress Monitoring Sheet, and related Resource Library tools.", "Use handouts as teaching aids; complete any identifying information outside AdaptSW in approved school or agency systems."] },
  { title: "Suggested assessments", items: ["Review the Clinical Assessment Center for PHQ-9/PHQ-A, GAD-7, SCARED, Vanderbilt guidance, C-SSRS/SAFE-T guidance, ACEs/trauma resources, functional behavior screening, and substance-use screening guidance as appropriate.", "Use official publishers and local procedures. Screening tools support judgment and referral planning; they do not diagnose on their own."] },
  { title: "Follow-up plan", items: ["Set a 2-4 week review for mild/moderate concerns and a shorter review cycle for severe or higher-risk concerns.", "Document what was tried, implementation barriers, response data, family/school communication, and next steps in approved systems outside AdaptSW.", "Adjust one variable at a time: intensity, setting, adult response, skill target, reinforcement, or referral pathway."] },
  { title: "Red flags / referral guidance", items: ["If {riskLevel} includes imminent danger, suicidal ideation/self-harm, threats, abuse/neglect concern, psychosis, intoxication, unsafe aggression, or inability to maintain safety, follow crisis policy immediately.", "Consider FBA/BIP, CST/IEP/504 review, clinical referral, crisis support, child welfare procedure, substance-use evaluation, or medical consultation when concerns are persistent, severe, unsafe, or outside the current service scope.", "This guidance is educational and does not replace supervision, clinical judgment, emergency response, district procedures, or legal requirements."] }
];

export const cstSections = [
  { title: "Possible areas to explore", items: ["Review academic, behavior, social/emotional, attendance, health/developmental, family context, and intervention response data.", "Look for patterns across settings and barriers to educational access."] },
  { title: "Additional data needed", items: ["Collect teacher input, parent/caregiver input, attendance records, grades/work samples, observations, intervention logs, and progress data."] },
  { title: "Parent interview questions", items: ["What strengths should the team understand?", "What concerns are most important at home or school?", "What routines, stressors, or supports may affect school functioning?"] },
  { title: "Teacher interview questions", items: ["When do concerns occur most often?", "What supports have helped even briefly?", "How do concerns affect learning, participation, peer interaction, or independence?"] },
  { title: "Student interview questions", items: ["What part of school feels hardest?", "What helps on better days?", "Which adult or strategy helps you get back on track?"] },
  { title: "Observation suggestions", items: ["Observe across structured and unstructured settings, transitions, task demands, and peer contexts."] },
  { title: "Assessment/referral considerations", items: ["Match referral questions to suspected areas of need and district evaluation procedures."] },
  { title: "Possible eligibility categories to review", items: ["Review categories that may be relevant to documented concerns, including autism, emotional regulation impairment, specific learning disability, other health impairment, communication impairment, intellectual disability, multiple disabilities, or preschool child with a disability."] },
  { title: "Caution", items: ["This does not determine eligibility and is not legal advice. Verify with district procedures, NJDOE guidance, IDEA, and N.J.A.C. 6A:14."] }
];

export const presentLevelsSections = [
  { title: "Strengths", items: ["Summarize skills, interests, relationships, motivators, and protective factors connected to school functioning."] },
  { title: "Needs", items: ["Name the educational, functional, social/emotional, behavioral, communication, attendance, or executive functioning needs."] },
  { title: "Impact statement", items: ["Explain how the needs affect access to instruction, participation, peer relationships, attendance, independence, or progress."] },
  { title: "Functional performance summary", items: ["Describe routines, transitions, self-management, coping, help-seeking, and school participation."] },
  { title: "Academic/social/emotional summary", items: ["Connect academic functioning with social/emotional or behavioral patterns when relevant."] },
  { title: "Measurable baseline", items: ["Include frequency, duration, intensity, rating scale, attendance, completion, or observational baseline."] },
  { title: "Parent input summary", items: ["Summarize caregiver concerns and priorities without identifiers."] },
  { title: "Teacher input summary", items: ["Summarize classroom observations, strengths, supports tried, and current barriers."] },
  { title: "Accommodations to consider", items: ["Consider visual supports, breaks, previewing, check-ins, chunking, organization tools, reduced public attention, or alternate response modes."] },
  { title: "Service considerations", items: ["Identify whether counseling, consultation, behavior support, attendance intervention, or CST follow-up may be considered through team procedures."] },
  { title: "Progress monitoring ideas", items: ["Track baseline-aligned data at a realistic frequency and review trends."] },
  { title: "Related IEP goals", items: ["Connect to goals for self-advocacy, emotional regulation, attendance, executive functioning, peer relationships, or transition skills."] }
];

export const meetingPrepSections = [
  { title: "Meeting agenda", items: ["Clarify purpose of {meetingType}, review strengths, review concerns, review available data, discuss options, and identify next steps."] },
  { title: "Strengths to highlight", items: ["Start with strengths, successful supports, relationships, interests, and progress since the last review."] },
  { title: "Questions to ask", items: ["What is working?", "What remains unclear?", "What data do we need before making decisions?", "What does the caregiver want the team to understand?"] },
  { title: "Areas needing clarification", items: ["Clarify timelines, intervention response, parent/teacher concerns, safety considerations, service questions, and documentation responsibilities."] },
  { title: "Parent-friendly explanations", items: ["Use plain language, define acronyms, explain options without predetermining outcomes, and invite caregiver questions."] },
  { title: "Suggested next steps", items: ["Assign follow-up tasks, confirm communication plan, and document decisions in district-approved systems."] },
  { title: "Documentation reminders", items: ["Record meeting purpose, participants, data reviewed, concerns, decisions, notices, and follow-up responsibilities according to district procedures."] },
  { title: "Follow-up checklist", items: ["Send agreed materials, schedule next contact, collect missing data, and review progress by the selected date."] }
];

export const njTimelineSections = [
  { title: "Key timeline reminders", items: ["Use referral and consent dates to confirm district timeline calculations.", "Account for school calendar, closures, and current district procedures."] },
  { title: "Suggested next steps", items: ["Confirm current stage, responsible team members, meeting needs, data still needed, and caregiver communication plan."] },
  { title: "Required team actions checklist", items: ["Document referral status, consent status, evaluation planning, notices, reports, eligibility discussion, and IEP steps as applicable."] },
  { title: "Parent communication reminder", items: ["Use parent-friendly explanations and district-approved notices/procedural safeguards."] },
  { title: "Disclaimer", items: ["Educational resource only. Verify with district procedures, NJDOE guidance, IDEA, and N.J.A.C. 6A:14."] }
];

export const eligibilityCards: BankCard[] = [
  eligibility("Autism", ["Autism", "Communication", "Social Skills"], ["Social communication, restricted/repetitive patterns, sensory needs, transitions, educational impact."], ["Developmental history, observations, communication data, adaptive/social functioning, teacher and caregiver input."]),
  eligibility("Emotional Regulation Impairment", ["Emotional Regulation", "Behavior", "Anxiety"], ["Mood, regulation, coping, peer/adult relationships, attendance, classroom participation, educational impact."], ["Behavior data, counseling input, observations, rating scales, intervention response, caregiver and teacher input."]),
  eligibility("Specific Learning Disability", ["Academic", "Executive Functioning"], ["Academic skill gaps, work completion, processing, intervention response, classroom performance."], ["Academic assessments, work samples, intervention data, observations, teacher input."]),
  eligibility("Other Health Impairment", ["ADHD", "Health", "Executive Functioning"], ["Attention, stamina, organization, alertness, health-related barriers, educational impact."], ["Medical information through proper channels, teacher reports, work completion, attendance, intervention response."]),
  eligibility("Communication Impairment", ["Communication", "Social Skills"], ["Language, speech, pragmatic communication, classroom access, peer interaction."], ["Speech-language data, observations, teacher/caregiver input, classroom communication demands."]),
  eligibility("Intellectual Disability", ["Adaptive", "Academic"], ["Cognitive and adaptive functioning, academic access, independence, functional skills."], ["Cognitive/adaptive data, academic performance, observations, developmental history."]),
  eligibility("Multiple Disabilities", ["Complex Needs"], ["Multiple areas of disability-related need that combine to affect educational planning."], ["Integrated multidisciplinary data, functional performance, medical/developmental information through proper channels."]),
  eligibility("Preschool Child with a Disability", ["Pre-K", "Developmental"], ["Developmental delay, communication, social/emotional, adaptive, motor, or early learning needs."], ["Preschool observations, developmental history, caregiver input, early intervention/preschool data."])
];

export const accommodationCards: BankCard[] = [
  accommodation("Chunked directions with visual checklist", "Classroom", ["ADHD", "Executive Functioning", "Organization"], "Use when multistep directions or task initiation are barriers.", "Provide directions in 1-3 step chunks with visual checklist and check for understanding."),
  accommodation("Discreet break option", "Behavior", ["Anxiety", "Emotional Regulation", "Behavior"], "Use when escalation can be reduced through planned regulation breaks.", "Student may request a brief, discreet reset break using an agreed signal."),
  accommodation("Preview transitions", "Classroom", ["Autism", "Anxiety", "Transition Planning"], "Use when changes, transitions, or uncertainty increase distress.", "Provide advance notice and visual preview before transitions or schedule changes."),
  accommodation("Reduced public attention", "Communication", ["Anxiety", "Social Skills"], "Use when public correction or performance increases distress.", "Provide feedback privately and offer alternate ways to participate."),
  accommodation("Attendance re-entry check-in", "Attendance", ["Attendance", "School Refusal"], "Use after absences or avoidance patterns.", "Provide a brief morning check-in and predictable first task after return."),
  accommodation("Sensory-aware seating", "Sensory", ["Autism", "Emotional Regulation"], "Use when sensory input affects regulation or attention.", "Seat away from high-traffic/noise areas and offer approved sensory tools."),
  accommodation("Testing breaks", "Testing", ["Anxiety", "ADHD"], "Use when stamina, anxiety, or attention affects testing.", "Provide brief supervised breaks according to testing rules and plan."),
  accommodation("Self-advocacy script", "Communication", ["Self-Advocacy", "Transition Planning"], "Use when student needs structured language for help-seeking.", "Provide sentence stems for asking questions, requesting clarification, or requesting support.")
];

export const goalBankCards: BankCard[] = [
  goal("Executive Functioning", ["Middle School", "High School", "Executive Functioning"], "Given a long-term assignment, the student will use a planner/checklist to identify steps, due dates, and completion status in 4 of 5 opportunities.", ["Task analysis checklist", "Weekly planner review"], "Work sample review and teacher/student rating."),
  goal("Attendance", ["Elementary", "Middle School", "Attendance"], "Given adult check-in support, the student will identify one attendance barrier and one coping/arrival strategy weekly for 8 consecutive weeks.", ["Identify barrier", "Use arrival routine"], "Attendance record and check-in log."),
  goal("Anxiety/Coping", ["Elementary", "Middle School", "Anxiety"], "When experiencing worry, the student will select and use an agreed coping strategy before avoidance in 4 of 5 observed opportunities.", ["Name body signal", "Use coping card"], "Staff observation and self-rating."),
  goal("Social Skills", ["Pre-K", "Elementary", "Social Skills"], "During structured peer activities, the student will use a taught prosocial phrase or action in 4 of 5 opportunities.", ["Ask to join", "Use turn-taking language"], "Observation tally."),
  goal("Self-Advocacy", ["Middle School", "High School", "Self-Advocacy"], "When support is needed, the student will use a self-advocacy script to request help or clarification in 4 of 5 opportunities.", ["Identify need", "Use script"], "Teacher report and student reflection."),
  goal("Emotional Regulation", ["Elementary", "Middle School", "Emotional Regulation"], "Given a visual scale, the student will identify regulation level and choose a matching strategy in 4 of 5 opportunities.", ["Identify level", "Choose strategy"], "Regulation scale log."),
  goal("Behavior", ["Elementary", "Behavior"], "When presented with a non-preferred task, the student will use a replacement behavior instead of target behavior in 80% of opportunities.", ["Request break", "Return to task"], "Frequency/ABC data."),
  goal("Peer Relationships", ["Elementary", "Middle School", "Peer Relationships"], "During peer conflict, the student will use problem-solving steps to identify a safe repair option in 4 of 5 opportunities.", ["State problem", "Choose repair"], "Counseling role-play and teacher observation."),
  goal("Transition Skills", ["High School", "Transition Skills"], "Given transition planning support, the student will identify postsecondary goal, support need, and next action step across 3 planning sessions.", ["Compare pathways", "Name support"], "Transition planning checklist.")
];

function eligibility(title: string, tags: string[], concerns: string[], data: string[]): BankCard {
  return {
    title,
    category: "Eligibility Area",
    tags,
    sections: [
      { heading: "Educational summary", items: concerns },
      { heading: "Data commonly reviewed", items: data },
      { heading: "Questions to consider", items: ["What is the educational impact?", "What interventions have been tried?", "What patterns appear across settings?"] },
      { heading: "Documentation suggestions", items: ["Summarize data sources, intervention response, observations, and caregiver/teacher input."] },
      { heading: "Common cautions", items: ["Do not determine eligibility in AdaptSW. Use team process and official criteria."] }
    ]
  };
}

function accommodation(title: string, category: string, tags: string[], when: string, language: string): BankCard {
  return {
    title,
    category,
    tags,
    sections: [
      { heading: "Accommodation", items: [title] },
      { heading: "When to use", items: [when] },
      { heading: "Example language", items: [language] },
      { heading: "Related goal areas", items: tags },
      { heading: "Related progress monitoring", items: ["Track use, independence, effectiveness, and teacher/student rating."] }
    ]
  };
}

function goal(title: string, tags: string[], statement: string, objectives: string[], measurement: string): BankCard {
  return {
    title,
    category: "Sample Goal",
    tags,
    sections: [
      { heading: "Goal statement", items: [statement] },
      { heading: "Objective examples", items: objectives },
      { heading: "Measurement method", items: [measurement] },
      { heading: "Mastery criteria", items: ["80% accuracy or 4 of 5 opportunities across 2-3 data checks unless team determines another criterion."] },
      { heading: "Progress monitoring suggestion", items: ["Use brief weekly or biweekly data review aligned to baseline."] }
    ]
  };
}
