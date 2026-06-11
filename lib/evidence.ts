export type EvidenceProfile = {
  strength: "Established" | "Promising" | "Practice-informed";
  ageRange: string;
  setting: string;
  difficulty: "Low" | "Moderate" | "High";
  timeRequired: string;
  practicalTips: string[];
  documentationLanguage: string;
  sources: string[];
};

export const defaultEvidenceProfile: EvidenceProfile = {
  strength: "Practice-informed",
  ageRange: "Adapt to developmental level",
  setting: "School, home, outpatient, or community-based practice",
  difficulty: "Moderate",
  timeRequired: "10-30 minutes plus progress review",
  practicalTips: [
    "Pair direct skill instruction with environmental supports and consistent adult follow-through.",
    "Define one observable target and review implementation data before increasing intensity.",
    "Adapt language, examples, and reinforcement to culture, developmental level, and setting."
  ],
  documentationLanguage: "An evidence-informed strategy was selected based on the reported need, setting, strengths, barriers, and feasibility. Response to intervention should be reviewed with observable data and professional judgment.",
  sources: ["PBIS", "CASEL", "CDC", "AACAP", "AAP", "What Works Clearinghouse", "IDEA resources"]
};

export function evidenceForConcern(concern = "", setting = ""): EvidenceProfile {
  const value = concern.toLowerCase();
  const isBehavior = /behavior|aggression|defiance|fba|bip/.test(value);
  const isEmotional = /anxiety|depression|trauma|grief|emotion|stress/.test(value);

  if (isBehavior) {
    return {
      ...defaultEvidenceProfile,
      strength: "Established",
      setting: setting || "School, home, and community settings",
      sources: ["PBIS", "What Works Clearinghouse", "IDEA resources", "Evidence-based behavior support literature"],
      practicalTips: ["Operationally define the behavior before selecting supports.", "Teach and reinforce a functionally equivalent replacement skill.", "Monitor fidelity and outcome data separately."]
    };
  }

  if (isEmotional) {
    return {
      ...defaultEvidenceProfile,
      strength: "Promising",
      setting: setting || "School, outpatient, home, and community settings",
      sources: ["CASEL", "CDC", "AACAP", "AAP", "Evidence-based practice literature"],
      practicalTips: ["Begin with regulation and safety before problem solving.", "Use brief repeated practice across settings.", "Escalate or refer when risk, impairment, or symptom intensity exceeds the current scope of support."]
    };
  }

  return { ...defaultEvidenceProfile, setting: setting || defaultEvidenceProfile.setting };
}
