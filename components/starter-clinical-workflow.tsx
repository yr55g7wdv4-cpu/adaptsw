import { DecisionSupportTool } from "@/components/decision-support-tool";
import { PageHeader } from "@/components/page-header";

const commonDisclaimer = "Professional support only. This tool does not replace clinical judgment, supervision, emergency procedures, informed consent, agency policy, or legal and licensing requirements.";

export function StarterClinicalWorkflow({ type }: { type: "treatment" | "safety" | "discharge" }) {
  const config = {
    treatment: { eyebrow: "Clinical planning", title: "Treatment Plan Builder", description: "Create an editable, de-identified treatment plan with goals, objectives, interventions, caregiver strategies, progress measures, and discharge criteria.", sections: ["Presenting Needs and Strengths", "Long-Term Goals", "Measurable Objectives", "Interventions and Frequency", "Caregiver Strategies", "Progress Measures", "Review Timeline", "Discharge Criteria"] },
    safety: { eyebrow: "Crisis and safety", title: "Safety Plan Builder", description: "Organize professional safety-planning prompts for completion through approved agency or school crisis procedures.", sections: ["Warning Signs", "Internal Coping Strategies", "Supportive People and Settings", "Professional and Crisis Supports", "Environmental Safety Steps", "Caregiver or School Responsibilities", "Follow-Up Plan"] },
    discharge: { eyebrow: "Clinical documentation", title: "Discharge Summary Builder", description: "Draft objective discharge language covering services, progress, remaining needs, referrals, and continuity recommendations.", sections: ["Reason for Discharge", "Services Provided", "Progress Toward Goals", "Strengths and Protective Factors", "Remaining Needs", "Referrals and Resources", "Follow-Up Recommendations"] }
  }[type];
  return <div><PageHeader eyebrow={config.eyebrow} title={config.title} description={config.description} /><DecisionSupportTool title={config.title} description="Enter de-identified professional context only." disclaimer={commonDisclaimer} fields={[
    { name: "age", label: "Age", placeholder: "General age only" }, { name: "setting", label: "Setting", type: "select", options: ["School", "IIC", "Outpatient", "Community", "Home", "Crisis"] },
    { name: "concern", label: "Presenting needs", type: "textarea", placeholder: "Symptoms, behaviors, functional concerns, or service needs without identifiers." }, { name: "strengths", label: "Strengths and supports", type: "textarea", placeholder: "Skills, relationships, interests, protective factors, and current supports." },
    { name: "riskLevel", label: "Risk considerations", type: "textarea", placeholder: "General risk level and approved procedures already in place. Do not enter identifying details." }, { name: "needs", label: "Goals, needs, or remaining concerns", type: "textarea", placeholder: "Functional priorities and next-step needs." }
  ]} outputSections={config.sections.map((title) => ({ title, items: [sectionPrompt(title, type)] }))} relatedResources={[{ href: "/clinical-toolkit", label: "Clinical Toolkit", description: "Return to the complete clinical workflow." }, { href: "/my-library", label: "My Library", description: "Manage saved de-identified resources." }]} /></div>;
}

function sectionPrompt(section: string, type: string) { return `Draft concise professional ${section.toLowerCase()} language based on the entered strengths, needs, setting, and risk context. Keep the ${type} plan observable, practical, and reviewable.`; }
