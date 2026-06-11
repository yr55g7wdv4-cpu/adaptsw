import { ClinicalGenerator } from "@/components/clinical-generator";
import { PageHeader } from "@/components/page-header";
import { SmartRecommendations } from "@/components/smart-recommendations";
import { SessionPlansList } from "@/components/session-plans-list";

export default function SessionPlannerPage() {
  return (
    <>
      <PageHeader
        eyebrow="Planning"
        title="Session Planner"
        description="Create a 60-minute session plan with materials, activities, discussion questions, parent coaching recommendations, and homework."
      />
      <ClinicalGenerator
        tool="sessionPlanner"
        title="Session Plan"
        documentType="session_plan"
        fields={[
          { name: "age", label: "Age", type: "number", placeholder: "10" },
          { name: "grade", label: "Grade", placeholder: "4th grade" },
          { name: "concerns", label: "Concerns", type: "textarea", placeholder: "School avoidance, emotional dysregulation, peer conflict, grief, family stress." },
          { name: "strengths", label: "Strengths", type: "textarea", placeholder: "Skills, interests, motivators, relationships, or coping tools." },
          { name: "needs", label: "Needs", type: "textarea", placeholder: "Skill-building, support, access, communication, regulation, or safety needs." },
          { name: "familyChallenges", label: "Family challenges", type: "textarea", placeholder: "General non-identifying barriers, stressors, routines, or support needs." },
          { name: "schoolConcerns", label: "School concerns", type: "textarea", placeholder: "Attendance, academics, behavior, transitions, peer concerns, or classroom needs." }
        ]}
      />
      <SmartRecommendations
        items={[
          { href: "/toolkit-library", label: "Printable Tools", description: "Find posters, worksheets, and visual supports for the session." },
          { href: "/social-stories", label: "Social Story", description: "Draft an age-appropriate story for a target skill." },
          { href: "/parent-handouts", label: "Parent Handout", description: "Send home a practical strategy guide." },
          { href: "/intervention-playbooks", label: "Playbooks", description: "Review strategies by concern area." }
        ]}
      />
      <SessionPlansList />
    </>
  );
}
