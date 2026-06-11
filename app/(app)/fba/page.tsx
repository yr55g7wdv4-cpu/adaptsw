import { ClinicalGenerator } from "@/components/clinical-generator";
import { FbasList } from "@/components/fbas-list";
import { PageHeader } from "@/components/page-header";
import { SmartRecommendations } from "@/components/smart-recommendations";

export default function FbaPage() {
  return (
    <>
      <PageHeader
        eyebrow="Behavior support"
        title="FBA Generator"
        description="Generate a school Functional Behavior Assessment with hypotheses, replacement behaviors, data recommendations, and staff/home strategies."
      />
      <ClinicalGenerator
        tool="fba"
        title="Functional Behavior Assessment"
        documentType="fba"
        generateEndpoint="/api/fba/generate"
        saveEndpoint="/api/fbas"
        fields={[
          { name: "age", label: "Age", type: "number", placeholder: "10" },
          { name: "grade", label: "Grade", placeholder: "4th grade" },
          { name: "eligibilityOrDiagnosis", label: "Eligibility or diagnosis", placeholder: "Eligibility category, diagnosis, or general area if relevant." },
          { name: "concerns", label: "Concerns", type: "textarea", placeholder: "Primary behavior, regulation, attendance, peer, or participation concerns." },
          { name: "strengths", label: "Strengths", type: "textarea", placeholder: "Student strengths, relationships, motivators, skills, supports." },
          { name: "needs", label: "Needs", type: "textarea", placeholder: "Skill-building, environmental, communication, regulation, or safety needs." },
          { name: "familyChallenges", label: "Family challenges", type: "textarea", placeholder: "General non-identifying barriers, stressors, routines, or support needs." },
          { name: "schoolConcerns", label: "School concerns", type: "textarea", placeholder: "Classroom, hallway, lunch, recess, bus, transitions, academic, or peer concerns." },
          { name: "targetBehavior", label: "Target behavior", type: "textarea", placeholder: "Observable behavior to assess." },
          { name: "settingLocation", label: "Setting/location", type: "textarea", placeholder: "Classroom, hallway, lunch, recess, bus, transitions, home." },
          { name: "antecedentsTriggers", label: "Antecedents/triggers", type: "textarea", placeholder: "Events, demands, transitions, interactions, or conditions before behavior." },
          { name: "consequencesResponses", label: "Consequences/responses", type: "textarea", placeholder: "What happens after behavior; staff, peer, or environmental responses." },
          { name: "frequency", label: "Frequency", placeholder: "How often behavior occurs." },
          { name: "duration", label: "Duration", placeholder: "How long behavior lasts." },
          { name: "intensity", label: "Intensity", placeholder: "Low, moderate, high, or descriptive intensity." },
          { name: "currentInterventionsTried", label: "Current interventions tried", type: "textarea", placeholder: "Supports, consequences, accommodations, reinforcement, de-escalation." },
          { name: "hypothesizedFunction", label: "Hypothesized function", type: "textarea", placeholder: "Attention, escape/avoidance, access, sensory, communication, unknown." }
        ]}
      />
      <SmartRecommendations
        items={[
          { href: "/bip", label: "BIP", description: "Build the intervention plan from the FBA hypothesis." },
          { href: "/progress-monitoring", label: "Behavior Tracking", description: "Track frequency, duration, intensity, or goal progress." },
          { href: "/toolkit-library", label: "Replacement Behavior Worksheet", description: "Print supports from the resource vault." },
          { href: "/teacher-toolkit", label: "Teacher Strategy Sheet", description: "Share classroom-ready behavior supports." }
        ]}
      />
      <FbasList />
    </>
  );
}
