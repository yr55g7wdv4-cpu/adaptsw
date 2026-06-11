import { BipsList } from "@/components/bips-list";
import { ClinicalGenerator } from "@/components/clinical-generator";
import { PageHeader } from "@/components/page-header";
import { SmartRecommendations } from "@/components/smart-recommendations";

export default function BipPage() {
  return (
    <>
      <PageHeader
        eyebrow="Behavior support"
        title="BIP Generator"
        description="Generate a Behavior Intervention Plan with replacement behaviors, prevention strategies, reinforcement, staff response, safety planning, and data collection."
      />
      <ClinicalGenerator
        tool="bip"
        title="Behavior Intervention Plan"
        documentType="bip"
        generateEndpoint="/api/bip/generate"
        saveEndpoint="/api/bips"
        fields={[
          { name: "age", label: "Age", type: "number", placeholder: "10" },
          { name: "grade", label: "Grade", placeholder: "4th grade" },
          { name: "concerns", label: "Concerns", type: "textarea", placeholder: "Primary behavior, regulation, attendance, peer, or participation concerns." },
          { name: "strengths", label: "Strengths", type: "textarea", placeholder: "Skills, motivators, relationships, coping tools, or protective factors." },
          { name: "needs", label: "Needs", type: "textarea", placeholder: "Skill-building, environmental, communication, regulation, or safety needs." },
          { name: "familyChallenges", label: "Family challenges", type: "textarea", placeholder: "General non-identifying barriers, stressors, routines, or support needs." },
          { name: "schoolConcerns", label: "School concerns", type: "textarea", placeholder: "Classroom, transition, peer, academic, or attendance concerns." },
          { name: "targetBehavior", label: "Target behavior", type: "textarea", placeholder: "Observable behavior the plan will address." },
          { name: "functionOfBehavior", label: "Function of behavior", type: "textarea", placeholder: "Escape/avoidance, attention, access, sensory, communication, or other hypothesized function." },
          { name: "replacementBehavior", label: "Replacement behavior", type: "textarea", placeholder: "Expected skill or behavior the student will be taught to use instead." },
          { name: "preventionStrategies", label: "Prevention strategies", type: "textarea", placeholder: "Environmental supports, routines, prompts, accommodations, or antecedent strategies." },
          { name: "reinforcementPlan", label: "Reinforcement plan", type: "textarea", placeholder: "How replacement behavior and positive participation will be reinforced." },
          { name: "staffResponse", label: "Staff response", type: "textarea", placeholder: "How staff should respond when behavior occurs." },
          { name: "crisisSafetyPlan", label: "Crisis/safety plan", type: "textarea", placeholder: "De-escalation, safety procedures, contacts, or crisis steps if needed." },
          { name: "dataCollectionMethod", label: "Data collection method", type: "textarea", placeholder: "Frequency, duration, ABC data, interval recording, point sheet, or other monitoring method." }
        ]}
      />
      <SmartRecommendations
        items={[
          { href: "/progress-monitoring", label: "Progress Monitoring", description: "Track whether the plan is improving outcomes." },
          { href: "/parent-handouts", label: "Parent Home Plan", description: "Create caregiver-friendly home strategies." },
          { href: "/teacher-toolkit", label: "Teacher Strategy Sheet", description: "Print classroom implementation supports." },
          { href: "/intervention-playbooks", label: "Intervention Playbooks", description: "Find related prevention and replacement behavior ideas." }
        ]}
      />
      <BipsList />
    </>
  );
}
