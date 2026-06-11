import { ClinicalGenerator } from "@/components/clinical-generator";
import { EvaluationSummariesList } from "@/components/evaluation-summaries-list";
import { PageHeader } from "@/components/page-header";
import { SmartRecommendations } from "@/components/smart-recommendations";

export default function EvaluationSummaryPage() {
  return (
    <>
      <PageHeader
        eyebrow="School evaluation"
        title="Evaluation Summary Generator"
        description="Generate a professional evaluation summary with academic, behavioral, social-emotional, assessment, eligibility, and recommendation sections."
      />
      <ClinicalGenerator
        tool="evaluationSummary"
        title="Evaluation Summary"
        documentType="evaluation_summary"
        generateEndpoint="/api/evaluation-summary/generate"
        saveEndpoint="/api/evaluation-summaries"
        fields={[
          { name: "age", label: "Age", type: "number", placeholder: "10" },
          { name: "grade", label: "Grade", placeholder: "4th grade" },
          { name: "concerns", label: "Concerns", type: "textarea", placeholder: "De-identified referral concerns, priorities, or questions." },
          { name: "strengths", label: "Strengths", type: "textarea", placeholder: "Student strengths, protective factors, motivators, and supports." },
          { name: "needs", label: "Needs", type: "textarea", placeholder: "Identified educational, behavioral, social-emotional, or support needs." },
          { name: "familyChallenges", label: "Family challenges", type: "textarea", placeholder: "General non-identifying barriers, routines, stressors, or support needs." },
          { name: "schoolConcerns", label: "School concerns", type: "textarea", placeholder: "Attendance, academics, behavior, transitions, peer concerns, or classroom needs." },
          { name: "reasonForEvaluation", label: "Reason for evaluation", type: "textarea", placeholder: "Referral reason, evaluation type, and primary concerns." },
          { name: "academicFindings", label: "Academic findings", type: "textarea", placeholder: "Academic performance, classroom functioning, skill areas, and learning concerns." },
          { name: "behavioralFindings", label: "Behavioral findings", type: "textarea", placeholder: "Observed behaviors, patterns, triggers, and school impact." },
          { name: "socialEmotionalFindings", label: "Social/emotional findings", type: "textarea", placeholder: "Relationships, emotional regulation, coping, mood, and adjustment." },
          { name: "caregiverInput", label: "Caregiver input", type: "textarea", placeholder: "Caregiver observations, concerns, and priorities without identifiers." },
          { name: "teacherInput", label: "Teacher input", type: "textarea", placeholder: "Teacher observations, classroom concerns, and supports tried." },
          { name: "assessmentResults", label: "Assessment results", type: "textarea", placeholder: "Relevant assessments, rating scales, interviews, observations, and findings." },
          { name: "attendanceConcerns", label: "Attendance concerns", type: "textarea", placeholder: "Absences, tardies, patterns, or attendance impact." },
          { name: "eligibilityCategoryBeingConsidered", label: "Eligibility category being considered", placeholder: "Eligibility category or categories under consideration." },
          { name: "recommendationsRequested", label: "Recommendations requested", type: "textarea", placeholder: "Requested recommendations, interventions, accommodations, or next steps." }
        ]}
      />
      <SmartRecommendations
        items={[
          { href: "/iep-goals", label: "IEP Goals", description: "Draft goals based on identified needs." },
          { href: "/fba", label: "FBA", description: "Explore behavior patterns when concerns are functional." },
          { href: "/bip", label: "BIP", description: "Plan supports when behavior intervention is needed." },
          { href: "/resource-recommender", label: "Resource Recommender", description: "Find interventions, printables, and support categories." }
        ]}
      />
      <EvaluationSummariesList />
    </>
  );
}
