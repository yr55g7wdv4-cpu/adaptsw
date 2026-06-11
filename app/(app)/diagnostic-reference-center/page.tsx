import { DiagnosticReferenceCenter } from "@/components/diagnostic-reference-center";
import { PageHeader } from "@/components/page-header";
import { diagnosticDisclaimer } from "@/lib/diagnostic-reference-data";

export default function DiagnosticReferenceCenterPage() {
  return <div className="space-y-6"><section className="rounded-md border border-amber-300 bg-amber-50 p-5 text-amber-950"><h2 className="font-black">IMPORTANT PROFESSIONAL DISCLAIMER</h2><p className="mt-2 whitespace-pre-line text-sm leading-6">{diagnosticDisclaimer.replace("IMPORTANT PROFESSIONAL DISCLAIMER\n\n", "")}</p></section><PageHeader eyebrow="Educational diagnostic reference" title="DSM-5-TR Diagnostic Reference Center" description="Original educational summaries of diagnostic presentations, differential considerations, assessment references, documentation language, supports, red flags, and referral pathways. Consult the official DSM-5-TR for complete criteria." /><DiagnosticReferenceCenter /></div>;
}
