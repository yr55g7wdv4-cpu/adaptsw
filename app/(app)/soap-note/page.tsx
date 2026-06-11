import { ClinicalGenerator } from "@/components/clinical-generator";
import { PageHeader } from "@/components/page-header";
import { SmartRecommendations } from "@/components/smart-recommendations";

export default function SoapNotePage() {
  return (
    <>
      <PageHeader
        eyebrow="Documentation"
        title="SOAP Note Generator"
        description="Enter session details and generate a structured SOAP note draft for review, export, and saving."
      />
      <ClinicalGenerator
        tool="soap"
        title="SOAP Note"
        documentType="soap_note"
        fields={[
          { name: "age", label: "Age", type: "number", placeholder: "10" },
          { name: "grade", label: "Grade", placeholder: "4th grade" },
          { name: "concerns", label: "Concerns", type: "textarea", placeholder: "De-identified concerns, symptoms, needs, or stated themes." },
          { name: "strengths", label: "Strengths", type: "textarea", placeholder: "Skills, motivators, relationships, coping tools, or protective factors." },
          { name: "familyChallenges", label: "Family challenges", type: "textarea", placeholder: "General non-identifying family stressors, barriers, or support needs." },
          { name: "schoolConcerns", label: "School concerns", type: "textarea", placeholder: "Attendance, academics, behavior, peer concerns, transitions, classroom needs." },
          { name: "subjective", label: "Subjective", type: "textarea", placeholder: "Caregiver or student report without names or direct identifiers." },
          { name: "objective", label: "Objective", type: "textarea", placeholder: "Observed presentation, behavior, affect, participation, relevant facts." },
          { name: "assessment", label: "Assessment", type: "textarea", placeholder: "Professional interpretation, progress, risk considerations, response to intervention." },
          { name: "plan", label: "Plan", type: "textarea", placeholder: "Next steps, interventions, referrals, homework, follow-up." }
        ]}
      />
      <SmartRecommendations
        items={[
          { href: "/session-planner", label: "Plan Next Session", description: "Build a follow-up session from the plan section." },
          { href: "/progress-monitoring", label: "Track Progress", description: "Monitor coping, attendance, behavior, or goal progress." },
          { href: "/parent-handouts", label: "Parent Handout", description: "Create practical home recommendations." },
          { href: "/documents", label: "Documents Center", description: "Draft related de-identified notes, plans, assessments, and templates." }
        ]}
      />
    </>
  );
}
