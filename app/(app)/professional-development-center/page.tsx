import { PageHeader } from "@/components/page-header";
import { ProfessionalDevelopmentCenter } from "@/components/professional-development-center";

export default function ProfessionalDevelopmentCenterPage() {
  return (
    <>
      <PageHeader
        eyebrow="Professional learning"
        title="Professional Development Center"
        description="No Client Records. No EHR. No PHI Storage. Professional Development for Social Workers."
      />
      <ProfessionalDevelopmentCenter />
    </>
  );
}
