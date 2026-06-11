import { PageHeader } from "@/components/page-header";
import { CommunityResourceDatabase } from "@/components/community-resource-database";

export default function CommunityResourcesPage() {
  return (
    <>
      <PageHeader eyebrow="Community supports" title="Community Resource Database" description="Search draft resource cards by need, urgency, county, insurance, age range, and support category." />
      <CommunityResourceDatabase />
    </>
  );
}
