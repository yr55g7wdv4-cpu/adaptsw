import { DeidentifiedGenerator } from "@/components/deidentified-generator";
import { PageHeader } from "@/components/page-header";

export default function ParentHandoutsPage() {
  return (
    <>
      <PageHeader
        eyebrow="Family support"
        title="Parent Handout Generator"
        description="Create parent-friendly handouts with practical home strategies and school connection steps."
      />
      <DeidentifiedGenerator
        kind="parentHandout"
        title="Parent Handout"
        description="Create a de-identified handout that avoids private student or family details."
        fields={[
          { name: "age", label: "Age", type: "number", placeholder: "8" },
          { name: "concern", label: "Concern", type: "textarea", placeholder: "General concern such as anxiety, routines, anger, attendance, transitions." },
          { name: "homeChallenge", label: "Home challenge", type: "textarea", placeholder: "General home routine or support need." },
          { name: "schoolConcern", label: "School concern", type: "textarea", placeholder: "General school pattern or concern." },
          { name: "recommendedStrategy", label: "Recommended strategy", type: "textarea", placeholder: "Strategy to explain in parent-friendly language." }
        ]}
      />
    </>
  );
}
