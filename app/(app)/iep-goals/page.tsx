import { ClinicalGenerator } from "@/components/clinical-generator";
import { IepGoalsList } from "@/components/iep-goals-list";
import { PageHeader } from "@/components/page-header";
import { SmartRecommendations } from "@/components/smart-recommendations";

const goalAreas = [
  "Social Skills",
  "Emotional Regulation",
  "Attendance",
  "Behavior",
  "Executive Functioning",
  "Self-Advocacy",
  "Coping Skills",
  "Peer Relationships",
  "Transition Skills"
];

export default function IepGoalsPage() {
  return (
    <>
      <PageHeader
        eyebrow="IEP planning"
        title="IEP Goal Generator"
        description="Generate measurable school social work IEP goals with objectives, progress monitoring, teacher strategies, and parent recommendations."
      />
      <ClinicalGenerator
        tool="iepGoal"
        title="IEP Goal"
        documentType="iep_goal"
        generateEndpoint="/api/iep-goals/generate"
        saveEndpoint="/api/iep-goals"
        fields={[
          { name: "age", label: "Age", type: "number", placeholder: "10" },
          { name: "grade", label: "Grade", placeholder: "4th grade" },
          { name: "eligibilityOrDiagnosis", label: "Eligibility or diagnosis", placeholder: "Eligibility category, diagnosis, or general area if relevant." },
          { name: "concerns", label: "Concerns", type: "textarea", placeholder: "Primary social, emotional, behavioral, attendance, or executive functioning concern." },
          { name: "strengths", label: "Strengths", type: "textarea", placeholder: "Skills, motivators, relationships, coping tools, or protective factors." },
          { name: "needs", label: "Needs", type: "textarea", placeholder: "Skill-building, support, access, communication, regulation, or safety needs." },
          { name: "familyChallenges", label: "Family challenges", type: "textarea", placeholder: "General non-identifying barriers, stressors, routines, or support needs." },
          { name: "schoolConcerns", label: "School concerns", type: "textarea", placeholder: "Attendance, academics, behavior, transitions, peer concerns, or classroom needs." },
          { name: "currentLevelOfPerformance", label: "Current level of performance", type: "textarea", placeholder: "Current skills, baseline data, teacher observations, student needs." },
          { name: "goalArea", label: "Goal area", type: "select", placeholder: "Select goal area", options: goalAreas }
        ]}
      />
      <SmartRecommendations
        items={[
          { href: "/progress-monitoring", label: "Progress Monitoring", description: "Track goal progress with simple de-identified charts." },
          { href: "/parent-handouts", label: "Parent Handout", description: "Create family-friendly skill practice guidance." },
          { href: "/teacher-toolkit", label: "Teacher Supports", description: "Print classroom tools aligned with the goal area." },
          { href: "/evaluation-summary", label: "Evaluation Summary", description: "Connect goals to evaluation findings and needs." }
        ]}
      />
      <IepGoalsList />
    </>
  );
}
