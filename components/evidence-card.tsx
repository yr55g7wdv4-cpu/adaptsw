import { BookOpenCheck, Clock3, Gauge, MapPin, ShieldCheck } from "lucide-react";
import type { EvidenceProfile } from "@/lib/evidence";

export function EvidenceCard({ evidence }: { evidence: EvidenceProfile }) {
  return <section className="rounded-md border border-emerald-200 bg-emerald-50 p-5">
    <div className="flex items-start gap-3"><span className="rounded-md bg-white p-2 text-emerald-700"><BookOpenCheck className="h-5 w-5" /></span><div><p className="text-xs font-black uppercase tracking-wide text-emerald-800">Evidence snapshot</p><h3 className="mt-1 text-lg font-black text-navy-900">Why this recommendation is supportable</h3></div></div>
    <div className="mt-4 grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
      <Fact icon={ShieldCheck} label="Evidence strength" value={evidence.strength} />
      <Fact icon={MapPin} label="Best setting" value={evidence.setting} />
      <Fact icon={Gauge} label="Implementation" value={evidence.difficulty} />
      <Fact icon={Clock3} label="Time required" value={evidence.timeRequired} />
    </div>
    <div className="mt-4 grid gap-4 lg:grid-cols-2"><div><p className="text-sm font-black text-navy-900">Practical tips</p><ul className="mt-2 space-y-2 text-sm leading-6 text-clinical-ink/75">{evidence.practicalTips.map((tip) => <li key={tip}>- {tip}</li>)}</ul></div><div><p className="text-sm font-black text-navy-900">Documentation language</p><p className="mt-2 text-sm leading-6 text-clinical-ink/75">{evidence.documentationLanguage}</p></div></div>
    <p className="mt-4 border-t border-emerald-200 pt-3 text-xs leading-5 text-emerald-950"><span className="font-black">Supporting source families:</span> {evidence.sources.join(", ")}. Verify source fit, current guidance, and local requirements before use.</p>
  </section>;
}

function Fact({ icon: Icon, label, value }: { icon: typeof ShieldCheck; label: string; value: string }) {
  return <div className="rounded-md border border-emerald-100 bg-white p-3"><Icon className="h-4 w-4 text-emerald-700" /><p className="mt-2 text-[10px] font-black uppercase tracking-wide text-clinical-ink/45">{label}</p><p className="mt-1 text-sm font-bold text-navy-900">{value}</p></div>;
}
