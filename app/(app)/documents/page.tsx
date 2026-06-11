import { DocumentsCenter } from "@/components/documents-center";
import { PageHeader } from "@/components/page-header";

export default function DocumentsPage() {
  return (
    <div className="space-y-6">
      <PageHeader
        eyebrow="Document drafting"
        title="Documents Center"
        description="Generate editable de-identified documents, export to PDF or Word, and save reusable templates without creating client records or storing PHI/PII."
      />
      <DocumentsCenter />
    </div>
  );
}
