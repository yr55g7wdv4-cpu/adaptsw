export type DocumentCategory =
  | "Clinical Notes"
  | "Assessments"
  | "School-Based"
  | "Planning"
  | "Family & Community"
  | "Crisis & Safety";

export type DocumentDefinition = {
  id: string;
  category: DocumentCategory;
  title: string;
  purpose: string;
  sections: string[];
  prompts: string[];
};

export const documentCategories: DocumentCategory[] = [
  "Clinical Notes",
  "Assessments",
  "School-Based",
  "Planning",
  "Family & Community",
  "Crisis & Safety"
];

export const documentDefinitions: DocumentDefinition[] = [
  doc("soap-note", "Clinical Notes", "SOAP Note", "Organize subjective, objective, assessment, and plan content.", ["Subjective", "Objective", "Assessment", "Plan"], ["Age/grade or setting", "Concern addressed", "Observed functioning", "Intervention used", "Next step"]),
  doc("dap-note", "Clinical Notes", "DAP Note", "Draft data, assessment, and plan content for a brief clinical contact.", ["Data", "Assessment", "Plan"], ["Presenting concern", "Session focus", "Response to intervention", "Risk/safety note if applicable", "Follow-up"]),
  doc("birp-note", "Clinical Notes", "BIRP Note", "Draft behavior, intervention, response, and plan content.", ["Behavior", "Intervention", "Response", "Plan"], ["Observable behavior or concern", "Intervention provided", "Response/progress", "Barriers", "Next contact"]),
  doc("progress-note", "Clinical Notes", "Progress Note", "Summarize progress toward goals or service objectives.", ["Focus", "Progress", "Intervention", "Plan"], ["Goal area", "Current progress", "Skills practiced", "Needs remaining", "Plan"]),
  doc("contact-note", "Clinical Notes", "Contact Note", "Document a brief de-identified contact or outreach attempt.", ["Contact Purpose", "Summary", "Outcome", "Next Step"], ["Contact type", "Purpose", "General summary", "Outcome", "Follow-up"]),
  doc("case-management-note", "Clinical Notes", "Case Management Note", "Summarize coordination, referrals, barriers, and follow-up.", ["Need", "Coordination", "Referral/Resource", "Follow-Up"], ["Need addressed", "Resource discussed", "Barrier", "Consent/procedure reminder", "Next step"]),
  doc("crisis-note", "Clinical Notes", "Crisis Note", "Draft a crisis-contact summary without storing identifying details.", ["Concern", "Immediate Actions", "Consultation", "Follow-Up"], ["Safety concern", "Actions taken", "Notifications per policy", "Referral/support", "Follow-up plan"]),

  doc("social-history", "Assessments", "Social History", "Organize de-identified social, developmental, family, and school history.", ["Reason for Referral", "Background", "Functioning", "Strengths", "Needs", "Recommendations"], ["Age/grade", "Referral reason", "Family challenges", "School concerns", "Strengths", "Needs"]),
  doc("evaluation-summary", "Assessments", "Evaluation Summary", "Summarize assessment findings, educational impact, and recommendations.", ["Reason", "Data Reviewed", "Findings", "Educational Impact", "Recommendations"], ["Reason for evaluation", "Data sources", "Academic/behavioral findings", "Social-emotional findings", "Strengths", "Recommendations"]),
  doc("psychosocial-assessment", "Assessments", "Psychosocial Assessment", "Draft a broad psychosocial assessment summary.", ["Presenting Concerns", "Context", "Functioning", "Risk/Protective Factors", "Impressions", "Recommendations"], ["Concerns", "Strengths", "Family/community context", "School/work functioning", "Risk/protective factors", "Referral needs"]),
  doc("biopsychosocial-assessment", "Assessments", "Biopsychosocial Assessment", "Organize biological, psychological, social, and environmental factors.", ["Biological", "Psychological", "Social", "Strengths", "Needs", "Plan"], ["Health/development context", "Mood/behavior concerns", "Family/community challenges", "Strengths", "Needs", "Plan"]),
  doc("needs-assessment", "Assessments", "Needs Assessment", "Identify needs, barriers, strengths, resources, and recommended supports.", ["Current Needs", "Barriers", "Strengths", "Resources", "Recommendations"], ["Primary need", "Barriers", "Strengths", "Existing supports", "Resource gaps", "Next steps"]),

  doc("present-levels", "School-Based", "Present Levels", "Draft present levels for school functioning and educational impact.", ["Strengths", "Current Functioning", "Needs", "Educational Impact", "Supports"], ["Grade", "Strengths", "Academic/social-emotional functioning", "Needs", "Educational impact", "Supports"]),
  doc("iep-goals", "School-Based", "IEP Goals", "Draft measurable goal language and objectives.", ["Baseline", "Annual Goal", "Objectives", "Measurement", "Criteria"], ["Goal area", "Baseline", "Need", "Skill target", "Measurement", "Mastery criteria"]),
  doc("fba-summary", "School-Based", "FBA Summary", "Summarize functional behavior assessment patterns and hypotheses.", ["Target Concern", "Patterns", "Hypothesis", "Replacement Skills", "Recommendations"], ["Observable behavior", "Antecedents", "Consequences", "Setting events", "Hypothesized function", "Replacement skill"]),
  doc("bip", "School-Based", "BIP", "Draft behavior intervention plan sections.", ["Prevention", "Replacement Skills", "Reinforcement", "Response", "Monitoring"], ["Target behavior", "Function", "Prevention", "Replacement behavior", "Reinforcement", "Data collection"]),
  doc("eligibility-statement", "School-Based", "Eligibility Statement", "Draft team discussion language for eligibility considerations.", ["Data Reviewed", "Criteria Considered", "Educational Impact", "Team Considerations"], ["Eligibility area", "Data reviewed", "Educational impact", "Strengths", "Needs", "Questions"]),
  doc("cst-summary", "School-Based", "CST Summary", "Summarize CST concerns, data gaps, team questions, and next steps.", ["Concern", "Data Reviewed", "Data Gaps", "Team Questions", "Next Steps"], ["Concern", "Data reviewed", "Missing information", "Parent/teacher input", "Next team action"]),
  doc("meeting-summary", "School-Based", "Meeting Summary", "Draft a neutral summary of a school meeting.", ["Meeting Purpose", "Topics Discussed", "Decisions", "Follow-Up"], ["Purpose", "Topics", "Concerns", "Decisions", "Action items", "Follow-up"]),

  doc("session-plan", "Planning", "Session Plan", "Create a focused session plan with goals, activities, and follow-up.", ["Focus", "Goal", "Activity", "Materials", "Follow-Up"], ["Age/grade", "Concern", "Goal", "Activity", "Strengths", "Follow-up"]),
  doc("treatment-plan", "Planning", "Treatment Plan", "Draft de-identified treatment planning language.", ["Needs", "Goals", "Interventions", "Frequency", "Progress Measures"], ["Presenting needs", "Strengths", "Goals", "Interventions", "Frequency", "Progress measures"]),
  doc("service-plan", "Planning", "Service Plan", "Organize service needs, supports, providers, and next steps.", ["Needs", "Services", "Responsibilities", "Timeline", "Review"], ["Needs", "Services", "Supports", "Barriers", "Timeline", "Review date"]),
  doc("goal-progress-review", "Planning", "Goal Progress Review", "Summarize progress toward goals and updated supports.", ["Goal", "Progress", "Data", "Barriers", "Next Steps"], ["Goal", "Data reviewed", "Progress", "Barriers", "Next steps"]),

  doc("parent-meeting-summary", "Family & Community", "Parent Meeting Summary", "Draft a parent-friendly meeting summary.", ["Purpose", "Family Input", "School/Provider Input", "Plan", "Follow-Up"], ["Meeting purpose", "Family strengths/challenges", "Concerns", "Resources", "Next steps"]),
  doc("family-session-summary", "Family & Community", "Family Session Summary", "Summarize a family session without identifiers.", ["Focus", "Family Strengths", "Challenges", "Skills/Supports", "Plan"], ["Session focus", "Family strengths", "Challenges", "Skills discussed", "Plan"]),
  doc("referral-letter", "Family & Community", "Referral Letter", "Draft a de-identified referral letter template.", ["Reason for Referral", "Needs", "Strengths", "Requested Support", "Follow-Up"], ["Referral purpose", "Need", "Strengths", "Requested service", "Referral instructions"]),
  doc("family-support-plan", "Family & Community", "Family Support Plan", "Organize family needs, resources, and follow-up supports.", ["Needs", "Strengths", "Resources", "Steps", "Follow-Up"], ["Family challenges", "Strengths", "Resource needs", "Action steps", "Follow-up"]),

  doc("safety-plan", "Crisis & Safety", "Safety Plan", "Draft a safety planning template for completion outside AdaptSW.", ["Warning Signs", "Coping", "Support People", "Professional Supports", "Environment Safety"], ["Warning signs", "Coping options", "Support contacts placeholder", "Crisis procedure reminder", "Follow-up"]),
  doc("suicide-risk-summary", "Crisis & Safety", "Suicide Risk Summary", "Draft a non-identifying risk-summary framework.", ["Concern", "Risk Factors", "Protective Factors", "Actions Taken", "Plan"], ["Concern", "Risk factors", "Protective factors", "Consultation", "Immediate actions", "Follow-up"]),
  doc("threat-assessment-summary", "Crisis & Safety", "Threat Assessment Summary", "Draft a school threat assessment summary framework.", ["Concern", "Facts Reviewed", "Safety Actions", "Consultation", "Plan"], ["Threat concern", "Observable facts", "Safety actions", "Consultation", "Next steps"]),
  doc("crisis-response-plan", "Crisis & Safety", "Crisis Response Plan", "Organize crisis response roles, steps, and follow-up.", ["Immediate Response", "Roles", "Communication", "Referral", "Follow-Up"], ["Crisis type", "Immediate response", "Roles", "Communication procedure", "Referral", "Follow-up"])
];

function doc(id: string, category: DocumentCategory, title: string, purpose: string, sections: string[], prompts: string[]): DocumentDefinition {
  return { id, category, title, purpose, sections, prompts };
}
