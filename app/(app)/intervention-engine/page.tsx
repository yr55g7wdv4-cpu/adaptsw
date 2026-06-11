import { DecisionSupportTool } from "@/components/decision-support-tool";
import { PageHeader } from "@/components/page-header";
import { gradeBandOptions, interventionConcernFilters, interventionSections, interventionSettingOptions, relatedDecisionResources, riskLevelOptions, severityOptions } from "@/lib/decision-support-config";

export default function InterventionEnginePage() {
  return (
    <>
      <PageHeader eyebrow="Decision support" title="Intervention Engine" description="Match de-identified concerns to interventions, rationale, session plans, school/family strategies, assessments, monitoring, handouts, and referral guidance." />
      <DecisionSupportTool
        title="Intervention Engine"
        description="Use this to answer: what should I use with this student, family, or clinical situation without entering identifying information?"
        fields={[
          { name: "ageRange", label: "Age", placeholder: "Age 10 or ages 8-10" },
          { name: "gradeBand", label: "Grade", type: "select", options: gradeBandOptions },
          { name: "setting", label: "Setting", type: "select", options: interventionSettingOptions },
          { name: "concernArea", label: "Presenting concern", placeholder: "Peer conflict, attendance, emotional regulation..." },
          { name: "diagnosis", label: "Diagnosis / suspected diagnosis", placeholder: "ADHD, anxiety, autism, trauma history, unknown..." },
          { name: "severity", label: "Severity", type: "select", options: severityOptions },
          { name: "riskLevel", label: "Risk level", type: "select", options: riskLevelOptions },
          { name: "filters", label: "Concern filters", type: "checkboxes", options: interventionConcernFilters },
          { name: "strengths", label: "Strengths", type: "textarea", placeholder: "Skills, relationships, motivators, interests." },
          { name: "familySchoolChallenges", label: "Family/school barriers", type: "textarea", placeholder: "General non-identifying barriers, access concerns, implementation barriers, routines, school concerns." }
        ]}
        outputSections={interventionSections}
        relatedResources={relatedDecisionResources}
        disclaimer="Educational decision support only. Do not enter identifying information. Follow supervision, district/agency procedures, crisis protocols, and clinical judgment."
      />
    </>
  );
}
