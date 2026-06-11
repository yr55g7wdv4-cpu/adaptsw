import { PageHeader } from "@/components/page-header";
import { SearchableResourceBank } from "@/components/searchable-resource-bank";
import { accommodationCards } from "@/lib/decision-support-config";

const filters = ["ADHD", "Anxiety", "Autism", "Executive Functioning", "Attendance", "Emotional Regulation", "Behavior", "Social Skills", "Communication", "Transition Planning", "Classroom", "Testing", "Organization", "Sensory"];

export default function AccommodationBankPage() {
  return (
    <>
      <PageHeader eyebrow="Decision support" title="Accommodation Bank" description="Search accommodations by concern and category, with example language and related monitoring ideas." />
      <SearchableResourceBank
        title="Accommodation Bank"
        description="Browse classroom, testing, organization, behavior, communication, sensory, attendance, and executive-functioning supports."
        filters={filters}
        cards={accommodationCards}
        disclaimer="Educational drafting support only. Accommodation decisions should follow team procedures and district documentation systems."
      />
    </>
  );
}

