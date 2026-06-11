import { PageHeader } from "@/components/page-header";
import { SearchableResourceBank } from "@/components/searchable-resource-bank";
import { goalBankCards } from "@/lib/decision-support-config";

const filters = ["Pre-K", "Elementary", "Middle School", "High School", "Executive Functioning", "Attendance", "Anxiety", "Social Skills", "Self-Advocacy", "Emotional Regulation", "Behavior", "Peer Relationships", "Transition Skills"];

export default function GoalBankPage() {
  return (
    <>
      <PageHeader eyebrow="IEP planning" title="Goal Bank" description="Search sample goals with objectives, measurement methods, mastery criteria, and monitoring suggestions." />
      <SearchableResourceBank
        title="Goal Bank"
        description="Use as a de-identified drafting reference. Teams should individualize goals using current baseline data."
        filters={filters}
        cards={goalBankCards}
        disclaimer="Sample goals are educational drafting supports and must be individualized by the IEP team."
      />
    </>
  );
}
