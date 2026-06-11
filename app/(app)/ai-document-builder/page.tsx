import { DocumentsCenter } from "@/components/documents-center";
import { PageHeader } from "@/components/page-header";

export default function AiDocumentBuilderPage() {
  return <div className="space-y-6"><PageHeader eyebrow="AI drafting workspace" title="AI Document Builder" description="Generate and edit de-identified social histories, evaluation summaries, present levels, FBA/BIP documents, SOAP notes, treatment plans, and other professional documents. Export to Word or PDF and save to My Library." /><DocumentsCenter /></div>;
}
