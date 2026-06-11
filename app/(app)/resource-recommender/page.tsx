import { PageHeader } from "@/components/page-header";
import { ResourceRecommender } from "@/components/resource-recommender";

export default function ResourceRecommenderPage() {
  return (
    <>
      <PageHeader
        eyebrow="Resource planning"
        title="What Should I Use?"
        description="Use grade band, concern, severity, setting, strengths, challenges, and interventions tried to match needs with printables, handouts, teacher tools, community resources, and intervention playbooks."
      />
      <ResourceRecommender />
    </>
  );
}
