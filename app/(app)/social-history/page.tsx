import { ClinicalGenerator } from "@/components/clinical-generator";
import { PageHeader } from "@/components/page-header";
import { SmartRecommendations } from "@/components/smart-recommendations";
import { SocialHistoriesList } from "@/components/social-histories-list";

export default function SocialHistoryPage() {
  return (
    <>
      <PageHeader
        eyebrow="School documentation"
        title="School Social History Generator"
        description="Generate a CST-ready school social history report and save it to Supabase."
      />
      <ClinicalGenerator
        tool="socialHistory"
        title="School Social History"
        documentType="social_history"
        generateEndpoint="/api/social-history/generate"
        saveEndpoint="/api/social-histories"
        fields={[
          { name: "age", label: "Age", type: "number", placeholder: "10" },
          { name: "grade", label: "Grade", placeholder: "4th grade" },
          { name: "concerns", label: "Concerns", type: "textarea", placeholder: "De-identified referral concerns, priorities, or questions." },
          { name: "strengths", label: "Strengths", type: "textarea", placeholder: "Student, family, school, peer, and community strengths." },
          { name: "needs", label: "Needs", type: "textarea", placeholder: "Educational, social-emotional, behavioral, attendance, or support needs." },
          { name: "familyChallenges", label: "Family challenges", type: "textarea", placeholder: "General non-identifying family context, routines, strengths, stressors." },
          { name: "schoolConcerns", label: "School concerns", type: "textarea", placeholder: "Learning, attendance, behavior, peer concerns, transitions, classroom needs." },
          { name: "developmentalHistory", label: "Developmental history", type: "textarea", placeholder: "Milestones, early development, speech/language, motor, adaptive skills." },
          { name: "medicalMentalHealthHistory", label: "Medical/mental health history", type: "textarea", placeholder: "Relevant medical, mental health, medications, providers, hospitalizations." },
          { name: "servicesInterventionsTried", label: "Services/interventions previously tried", type: "textarea", placeholder: "Counseling, interventions, supports, referrals, accommodations." },
          { name: "reasonForReferral", label: "Reason for referral", type: "textarea", placeholder: "Why the student was referred for CST/social history." }
        ]}
      />
      <SmartRecommendations
        items={[
          { href: "/iep-goals", label: "IEP Goals", description: "Turn identified needs into measurable school goals." },
          { href: "/evaluation-summary", label: "Evaluation Summary", description: "Summarize evaluation findings and recommendations." },
          { href: "/intervention-playbooks", label: "Attendance Toolkit", description: "Use playbooks for attendance, refusal, and adjustment concerns." },
          { href: "/parent-handouts", label: "Parent Handout", description: "Create a family-friendly support handout." }
        ]}
      />
      <SocialHistoriesList />
    </>
  );
}
