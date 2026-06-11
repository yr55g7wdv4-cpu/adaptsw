"use client";

import { BookOpen, Copy, Download, FileDown, Printer, Search, Sparkles } from "lucide-react";
import { useMemo, useState } from "react";
import { SaveToLibraryButton } from "@/components/save-to-library-button";
import { diagnosticCategories, diagnosticDisclaimer, diagnosticReferences, type DiagnosticReference } from "@/lib/diagnostic-reference-data";
import { exportPdf, exportWord } from "@/lib/exporters";

const considerationFields = ["Symptoms", "Behaviors", "Functional Concerns", "School Concerns", "Family Concerns"];

export function DiagnosticReferenceCenter() {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("All Categories");
  const [selected, setSelected] = useState<DiagnosticReference>(diagnosticReferences[0]);
  const [values, setValues] = useState<Record<string, string>>({});
  const [considerations, setConsiderations] = useState<DiagnosticReference[]>([]);

  const filtered = useMemo(() => diagnosticReferences.filter((item) => {
    const text = [item.name, item.category, item.overview, ...item.keywords].join(" ").toLowerCase();
    return (category === "All Categories" || item.category === category) && (!query.trim() || text.includes(query.trim().toLowerCase()));
  }), [category, query]);

  function runConsiderations() {
    const input = Object.values(values).join(" ").toLowerCase();
    const ranked = diagnosticReferences.map((item) => ({ item, score: item.keywords.reduce((total, keyword) => total + (input.includes(keyword) ? 2 : keyword.split(" ").some((word) => word.length > 4 && input.includes(word)) ? 1 : 0), 0) })).filter((result) => result.score > 0).sort((a, b) => b.score - a.score).slice(0, 5).map((result) => result.item);
    setConsiderations(ranked.length ? ranked : diagnosticReferences.filter((item) => ["Adjustment Disorder", "Generalized Anxiety Disorder", "Major Depressive Disorder", "ADHD"].includes(item.name)));
  }

  return (
    <div className="space-y-6">
      <section className="rounded-md border border-clinical-line bg-white p-5 shadow-soft">
        <div className="grid gap-4 lg:grid-cols-[1fr_0.55fr]">
          <label><span className="text-sm font-semibold text-clinical-ink">Search diagnostic references</span><span className="mt-2 flex items-center gap-2 rounded-md border border-clinical-line px-3 py-2.5"><Search className="h-4 w-4 text-clinical-ink/50" /><input className="w-full bg-transparent text-sm outline-none" value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search ADHD, mood, trauma, school refusal, psychosis..." /></span></label>
          <label><span className="text-sm font-semibold text-clinical-ink">Diagnostic category</span><select className="focus-ring mt-2 w-full rounded-md border border-clinical-line px-3 py-2.5 text-sm" value={category} onChange={(event) => setCategory(event.target.value)}><option>All Categories</option>{diagnosticCategories.map((item) => <option key={item}>{item}</option>)}</select></label>
        </div>
      </section>

      <section className="grid gap-6 xl:grid-cols-[0.55fr_1.45fr]">
        <div className="max-h-[850px] space-y-2 overflow-auto rounded-md border border-clinical-line bg-white p-4 shadow-soft">
          {filtered.map((item) => <button key={item.id} type="button" className={`focus-ring w-full rounded-md border p-3 text-left ${selected.id === item.id ? "border-purple-300 bg-purple-50" : "border-clinical-line hover:bg-navy-50"}`} onClick={() => setSelected(item)}><span className="text-xs font-bold uppercase tracking-wide text-purple-700">{item.category}</span><span className="mt-1 block text-sm font-black text-navy-900">{item.name}</span></button>)}
        </div>
        <DiagnosticSheet item={selected} />
      </section>

      <section className="rounded-md border border-purple-200 bg-white p-5 shadow-soft">
        <div className="flex items-start gap-3"><span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-md bg-purple-50 text-purple-700"><Sparkles className="h-5 w-5" /></span><div><h2 className="text-xl font-black text-navy-900">Possible Diagnostic Considerations</h2><p className="mt-1 text-sm leading-6 text-clinical-ink/65">Enter de-identified features to organize possibilities for licensed evaluation. This tool does not diagnose or determine that criteria are met.</p></div></div>
        <div className="mt-5 grid gap-4 md:grid-cols-2">
          {considerationFields.map((field) => <label key={field} className={field === "Symptoms" ? "md:col-span-2" : ""}><span className="text-sm font-semibold text-clinical-ink">{field}</span><textarea className="focus-ring mt-2 min-h-24 w-full rounded-md border border-clinical-line px-3 py-2.5 text-sm" value={values[field] ?? ""} onChange={(event) => setValues({ ...values, [field]: event.target.value })} placeholder="Use general, non-identifying information only." /></label>)}
        </div>
        <button type="button" className="focus-ring mt-5 inline-flex w-full items-center justify-center gap-2 rounded-md bg-navy-900 px-4 py-3 text-sm font-semibold text-white hover:bg-navy-800" onClick={runConsiderations}><Sparkles className="h-4 w-4" />Generate Possible Considerations</button>
        {considerations.length ? <ConsiderationResults items={considerations} input={values} /> : null}
      </section>
    </div>
  );
}

function DiagnosticSheet({ item }: { item: DiagnosticReference }) {
  const content = diagnosticText(item);
  return <article className="rounded-md border border-clinical-line bg-white p-5 shadow-soft">
    <div className="flex flex-col gap-4 lg:flex-row lg:items-start lg:justify-between"><div><p className="text-xs font-bold uppercase tracking-wide text-purple-700">{item.category}</p><h2 className="mt-2 text-2xl font-black text-navy-900">{item.name}</h2><p className="mt-2 max-w-3xl text-sm leading-6 text-clinical-ink/70">{item.overview}</p></div><BookOpen className="h-6 w-6 shrink-0 text-purple-700" /></div>
    <div className="mt-5 grid gap-2 sm:grid-cols-2 xl:grid-cols-5">
      <button type="button" className="focus-ring inline-flex items-center justify-center gap-2 rounded-md border border-clinical-line px-3 py-2 text-sm font-semibold text-navy-800" onClick={() => navigator.clipboard.writeText(content)}><Copy className="h-4 w-4" />Copy</button>
      <button type="button" className="focus-ring inline-flex items-center justify-center gap-2 rounded-md bg-navy-900 px-3 py-2 text-sm font-semibold text-white" onClick={() => exportWord(`${item.name} Diagnostic Reference`, content)}><Download className="h-4 w-4" />Word</button>
      <button type="button" className="focus-ring inline-flex items-center justify-center gap-2 rounded-md bg-purple-700 px-3 py-2 text-sm font-semibold text-white" onClick={() => exportPdf(`${item.name} Diagnostic Reference`, content)}><FileDown className="h-4 w-4" />PDF</button>
      <button type="button" className="focus-ring inline-flex items-center justify-center gap-2 rounded-md border border-clinical-line px-3 py-2 text-sm font-semibold text-navy-800" onClick={() => printDiagnostic(item)}><Printer className="h-4 w-4" />Print</button>
      <SaveToLibraryButton className="w-full" resource={{ title: `${item.name} Diagnostic Reference Sheet`, type: "Diagnostic Reference Sheet", category: "Assessments", tags: ["DSM-5-TR", "Diagnostic Reference", "Clinical Assessment", "Professional Development", item.category], content, sourceTool: "DSM-5-TR Diagnostic Reference Center" }} />
    </div>
    <div className="mt-3 grid gap-2 sm:grid-cols-2">
      <SaveToLibraryButton className="w-full" resource={{ title: `${item.name} Assessment Tool References`, type: "Assessment Tool Reference", category: "Assessments", tags: ["DSM-5-TR", "Diagnostic Reference", "Clinical Assessment", "Professional Development"], content: [diagnosticDisclaimer, "", `${item.name} Assessment Tool References`, ...item.assessmentTools.map((entry) => `- ${entry}`), "", "Use official publishers, licensing requirements, local procedures, and clinical judgment."].join("\n"), sourceTool: "DSM-5-TR Diagnostic Reference Center" }} />
      <SaveToLibraryButton className="w-full" resource={{ title: `${item.name} Documentation Examples`, type: "Documentation Examples", category: "Documentation", tags: ["DSM-5-TR", "Diagnostic Reference", "Clinical Assessment", "Professional Development"], content: [diagnosticDisclaimer, "", `${item.name} Documentation Examples`, ...item.documentationExamples.map((entry) => `- ${entry}`)].join("\n"), sourceTool: "DSM-5-TR Diagnostic Reference Center" }} />
    </div>
    <div className="mt-6 space-y-4">{diagnosticSections(item).map((section, index) => <section key={section.title} className="rounded-md border border-clinical-line bg-clinical-gray p-4"><h3 className="font-black text-navy-900">{index + 1}. {section.title}</h3><ul className="mt-3 space-y-2 text-sm leading-6 text-clinical-ink/75">{section.items.map((entry) => <li key={entry}>- {entry}</li>)}</ul></section>)}</div>
  </article>;
}

function ConsiderationResults({ items, input }: { items: DiagnosticReference[]; input: Record<string, string> }) {
  const content = [diagnosticDisclaimer, "", "Possible Diagnostic Considerations", ...items.flatMap((item) => ["", item.name, `Why explore: ${item.overview}`, `Differential diagnoses: ${item.differentialDiagnosis.join(", ")}`, `Assessment tools: ${item.assessmentTools.join(", ")}`, `Referral considerations: ${item.referralConsiderations.join(" ")}`])].join("\n");
  return <div className="mt-6 space-y-4"><Disclaimer compact />{items.map((item) => <article key={item.id} className="rounded-md border border-clinical-line bg-clinical-gray p-4"><p className="text-xs font-bold uppercase tracking-wide text-purple-700">Possible consideration to explore</p><h3 className="mt-1 text-lg font-black text-navy-900">{item.name}</h3><p className="mt-2 text-sm leading-6 text-clinical-ink/70">{item.overview}</p><p className="mt-3 text-sm"><span className="font-bold">Differential diagnoses:</span> {item.differentialDiagnosis.join(", ")}</p><p className="mt-2 text-sm"><span className="font-bold">Assessment references:</span> {item.assessmentTools.join(", ")}</p></article>)}<div className="grid gap-2 sm:grid-cols-4"><button type="button" className="focus-ring rounded-md border border-clinical-line px-3 py-2.5 text-sm font-semibold" onClick={() => exportWord("Differential Diagnosis Guide", content)}>Word</button><button type="button" className="focus-ring rounded-md border border-clinical-line px-3 py-2.5 text-sm font-semibold" onClick={() => exportPdf("Differential Diagnosis Guide", content)}>PDF</button><button type="button" className="focus-ring rounded-md border border-clinical-line px-3 py-2.5 text-sm font-semibold" onClick={() => printText("Differential Diagnosis Guide", content)}>Print</button><SaveToLibraryButton className="w-full" resource={{ title: "Possible Diagnostic Considerations", type: "Differential Diagnosis Guide", category: "Assessments", tags: ["DSM-5-TR", "Diagnostic Reference", "Clinical Assessment", "Professional Development"], content: `${content}\n\nDe-identified input summary\n${Object.entries(input).map(([key, value]) => `${key}: ${value}`).join("\n")}`, sourceTool: "DSM-5-TR Diagnostic Reference Center" }} /></div></div>;
}

function diagnosticSections(item: DiagnosticReference) { return [
  { title: "Diagnostic Overview", items: [item.overview] }, { title: "DSM-5-TR Criteria Summary", items: item.criteriaSummary }, { title: "Common Symptoms", items: item.symptoms }, { title: "Clinical Presentation", items: item.clinicalPresentation }, { title: "School Presentation", items: item.schoolPresentation }, { title: "Home Presentation", items: item.homePresentation }, { title: "Differential Diagnosis", items: item.differentialDiagnosis }, { title: "Assessment Tools", items: item.assessmentTools }, { title: "Documentation Examples", items: item.documentationExamples }, { title: "Intervention Considerations", items: item.interventionConsiderations }, { title: "School Supports", items: item.schoolSupports }, { title: "Parent Supports", items: item.parentSupports }, { title: "Clinical Supports", items: item.clinicalSupports }, { title: "Red Flags", items: item.redFlags }, { title: "Referral Considerations", items: item.referralConsiderations }
]; }
function diagnosticText(item: DiagnosticReference) { return [diagnosticDisclaimer, "", `${item.name} Diagnostic Reference Sheet`, `Category: ${item.category}`, "", ...diagnosticSections(item).flatMap((section) => [section.title, ...section.items.map((entry) => `- ${entry}`), ""])].join("\n"); }
function Disclaimer({ compact = false }: { compact?: boolean }) { return <section className="rounded-md border border-amber-300 bg-amber-50 p-5 text-amber-950"><h2 className="font-black">IMPORTANT PROFESSIONAL DISCLAIMER</h2><p className={`mt-2 whitespace-pre-line ${compact ? "text-xs leading-5" : "text-sm leading-6"}`}>{diagnosticDisclaimer.replace("IMPORTANT PROFESSIONAL DISCLAIMER\n\n", "")}</p></section>; }
function printDiagnostic(item: DiagnosticReference) { printText(`${item.name} Diagnostic Reference Sheet`, diagnosticText(item)); }
function printText(title: string, content: string) { const win = window.open("", "_blank", "width=900,height=1100"); if (!win) return; win.document.write(`<html><head><title>${escapeHtml(title)}</title><style>@page{margin:.55in}body{font-family:Arial;color:#172033;line-height:1.5}h1{color:#0f2a4a}.disclaimer{border:2px solid #d97706;background:#fffbeb;padding:14px;font-size:11px;font-weight:600;white-space:pre-wrap}pre{white-space:pre-wrap;font-family:Arial;font-size:11px}</style></head><body><div class="disclaimer">${escapeHtml(diagnosticDisclaimer)}</div><h1>${escapeHtml(title)}</h1><pre>${escapeHtml(content.replace(diagnosticDisclaimer, ""))}</pre></body></html>`); win.document.close(); setTimeout(() => win.print(), 250); }
function escapeHtml(value: string) { return value.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;"); }
