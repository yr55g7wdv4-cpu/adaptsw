import { PageHeader } from "@/components/page-header";
import { SearchableResourceBank } from "@/components/searchable-resource-bank";
import { eligibilityCards } from "@/lib/decision-support-config";

const filters = ["Autism", "Emotional Regulation", "ADHD", "Communication", "Academic", "Adaptive", "Pre-K", "Developmental"];

export default function EligibilityGuidePage() {
  return (
    <>
      <PageHeader eyebrow="Knowledge base" title="Eligibility Knowledge Base" description="Searchable educational summaries, data commonly reviewed, questions, documentation suggestions, and cautions." />
      <SearchableResourceBank
        title="Eligibility Guide"
        description="Use these cards to organize team thinking. AdaptSW does not determine eligibility."
        filters={filters}
        cards={eligibilityCards}
        disclaimer="Not legal advice and does not determine eligibility. Verify with district procedures, NJDOE guidance, IDEA, and N.J.A.C. 6A:14."
      />
    </>
  );
}

