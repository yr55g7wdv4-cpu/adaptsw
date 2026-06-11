import { PageHeader } from "@/components/page-header";
import { ClinicalAssessmentCenter } from "@/components/clinical-assessment-center";

export default function ClinicalAssessmentCenterPage() {
  return (
    <div className="space-y-6">
      <PageHeader
        eyebrow="Clinical assessment support"
        title="Clinical Assessment Center"
        description="Educational screening resources, scoring guidance, interpretation support, referral prompts, and school social work assessment tools. Use official forms and do not store completed assessment results in AdaptSW."
      />
      <ClinicalAssessmentCenter />
    </div>
  );
}
