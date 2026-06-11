export type EvidenceLevel = "Strong" | "Moderate" | "Emerging" | "Practice-informed" | "Official guidance";

export type ResourceQualityItem = {
  id: string;
  title: string;
  category: "Intervention" | "School Tool" | "Clinical Tool" | "Assessment" | "Printable" | "Professional Development";
  ageRange: string;
  setting: string[];
  concern: string[];
  diagnosisTag: string[];
  evidenceLevel: EvidenceLevel;
  description: string;
  whenToUse: string;
  cautions: string;
  steps: string[];
  templateLink: string;
  relatedTools: string[];
};

export const resourceQualityItems: ResourceQualityItem[] = [
  {
    id: "regulated-problem-solving",
    title: "Regulated Problem-Solving Sequence",
    category: "Intervention",
    ageRange: "Elementary through High School",
    setting: ["School", "IIC", "Outpatient", "Home"],
    concern: ["Emotional regulation", "Aggression", "Peer conflict"],
    diagnosisTag: ["ADHD", "Autism", "ODD/defiance", "Trauma"],
    evidenceLevel: "Practice-informed",
    description: "A calm-first sequence that pairs regulation, problem definition, choice generation, repair, and follow-up monitoring.",
    whenToUse: "Use when a youth escalates quickly, struggles to name the problem, or needs adult support to repair conflict.",
    cautions: "Do not use as the only response to acute safety risk, threats, abuse disclosure, or suicidal/self-harm concerns.",
    steps: ["Regulate before discussing consequences", "Name the observable concern", "Offer two realistic repair choices", "Practice the replacement skill", "Review data within 1-2 weeks"],
    templateLink: "/toolkit-library?topic=Emotional%20Regulation",
    relatedTools: ["Intervention Playbooks", "Problem Solving Worksheet", "Progress Monitoring"]
  },
  {
    id: "attendance-reentry-plan",
    title: "Attendance Re-Entry Support Plan",
    category: "School Tool",
    ageRange: "Elementary through High School",
    setting: ["School", "Home"],
    concern: ["Attendance", "School refusal", "Anxiety"],
    diagnosisTag: ["Anxiety", "Depression", "Trauma"],
    evidenceLevel: "Practice-informed",
    description: "A strengths-based plan for reducing avoidance, rebuilding connection, and monitoring attendance barriers.",
    whenToUse: "Use after repeated absences, avoidance patterns, or return from crisis/medical leave.",
    cautions: "Escalate when safety risk, bullying, homelessness, abuse/neglect, or medical barriers require formal response.",
    steps: ["Identify non-blaming barriers", "Create a predictable arrival routine", "Assign a trusted adult check-in", "Reduce first-task friction", "Track attendance and engagement trends"],
    templateLink: "/intervention-playbooks",
    relatedTools: ["Teacher Consultation Tool", "Parent/Caregiver Strategies", "State Resource Center"]
  },
  {
    id: "measurement-based-care-check",
    title: "Measurement-Based Care Check",
    category: "Clinical Tool",
    ageRange: "Adolescent through adult, tool-dependent",
    setting: ["Outpatient", "IIC", "Community", "School consultation"],
    concern: ["Depression", "Anxiety", "Behavior", "Trauma"],
    diagnosisTag: ["ADHD", "Anxiety", "Depression", "Trauma"],
    evidenceLevel: "Moderate",
    description: "A structured review of symptom screeners, functioning, strengths, risk, and next-step fit.",
    whenToUse: "Use when planning treatment, monitoring progress, or deciding whether referral/supervision is needed.",
    cautions: "Screening scores do not diagnose. Follow official scoring, supervision, crisis policy, and licensing requirements.",
    steps: ["Choose an appropriate official tool", "Review score bands and functional impact", "Check risk and protective factors", "Match intervention intensity", "Set review date"],
    templateLink: "/clinical-assessment-center",
    relatedTools: ["Assessment Center", "Treatment Plan Builder", "Safety Plan Builder"]
  }
];
