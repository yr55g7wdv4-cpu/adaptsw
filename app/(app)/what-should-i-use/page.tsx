import { PageHeader } from "@/components/page-header";
import { ResourceRecommender } from "@/components/resource-recommender";

export default function WhatShouldIUsePage() {
  return <><PageHeader eyebrow="AI recommendation engine" title="What Should I Use?" description="Describe a de-identified need and receive coordinated assessment, intervention, accommodation, goal, parent-support, documentation, and progress-monitoring recommendations." /><ResourceRecommender /></>;
}
