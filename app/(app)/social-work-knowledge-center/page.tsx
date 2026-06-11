import { PageHeader } from "@/components/page-header";
import { SocialWorkKnowledgeCenter } from "@/components/social-work-knowledge-center";

export default function SocialWorkKnowledgeCenterPage() {
  return (
    <>
      <PageHeader
        eyebrow="Professional learning"
        title="Social Work Knowledge Center"
        description="Explore original educational summaries, ethics practice, theory review, school social work resources, and LSW exam prep connections."
      />
      <SocialWorkKnowledgeCenter />
    </>
  );
}
