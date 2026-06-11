"use client";

import { Download, ExternalLink, FileText, Printer, Search, Sparkles } from "lucide-react";
import { useMemo, useState } from "react";
import { assessmentDomains, assessmentResources, decisionSupportPrompts, interviewForms, type AssessmentDomain } from "@/lib/clinical-assessment-data";
import { SaveToLibraryButton } from "@/components/save-to-library-button";

const concerns = ["Depression", "Anxiety", "Suicide Risk", "Trauma", "ADHD", "Autism", "Behavior"] as const;
const settings = ["School consultation", "Parent meeting", "Teacher concern", "Crisis response", "Referral planning"];

export function ClinicalAssessmentCenter() {
  const [query, setQuery] = useState("");
  const [domain, setDomain] = useState<"All" | AssessmentDomain>("All");
  const [selectedConcern, setSelectedConcern] = useState<(typeof concerns)[number]>("Depression");
  const [selectedSetting, setSelectedSetting] = useState(settings[0]);

  const filtered = useMemo(() => {
    const normalized = query.trim().toLowerCase();
    return assessmentResources
      .filter((item) => domain === "All" || item.domain === domain)
      .filter((item) => {
        if (!normalized) return true;
        return [item.title, item.domain, item.useCase, item.scoring, item.interpretation, item.tags.join(" ")].join(" ").toLowerCase().includes(normalized);
      });
  }, [domain, query]);

  const recommendations = assessmentResources.filter((item) => item.domain === selectedConcern).slice(0, 3);

  function printPage() {
    window.print();
  }

  return (
    <div className="space-y-6">
      <section className="rounded-md border border-purple-200 bg-purple-50 p-5">
        <p className="text-lg font-black leading-7 text-navy-900">No PHI storage. No client records. Educational and clinical support use only.</p>
        <p className="mt-2 text-sm leading-6 text-purple-950">
          Use official forms and local procedures. AdaptSW does not diagnose, replace supervision, or store completed assessment results.
        </p>
      </section>

      <section className="rounded-md border border-clinical-line bg-white p-5 shadow-soft">
        <div className="grid gap-4 lg:grid-cols-[1fr_0.65fr_0.35fr]">
          <label>
            <span className="text-sm font-semibold text-clinical-ink">Search assessments</span>
            <span className="mt-2 flex items-center gap-2 rounded-md border border-clinical-line px-3 py-2.5">
              <Search className="h-4 w-4 text-clinical-ink/50" />
              <input className="w-full bg-transparent text-sm outline-none" value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search depression, suicide risk, Vanderbilt, SCARED, scoring..." />
            </span>
          </label>
          <label>
            <span className="text-sm font-semibold text-clinical-ink">Domain</span>
            <select className="focus-ring mt-2 w-full rounded-md border border-clinical-line px-3 py-2.5 text-sm" value={domain} onChange={(event) => setDomain(event.target.value as "All" | AssessmentDomain)}>
              <option>All</option>
              {assessmentDomains.map((item) => <option key={item}>{item}</option>)}
            </select>
          </label>
          <button type="button" className="focus-ring mt-7 inline-flex items-center justify-center gap-2 rounded-md border border-clinical-line px-4 py-2.5 text-sm font-semibold text-navy-800 hover:bg-navy-50" onClick={printPage}>
            <Printer className="h-4 w-4" />
            Print / Save PDF
          </button>
        </div>
      </section>

      <section className="grid gap-4 md:grid-cols-2 xl:grid-cols-7">
        {assessmentDomains.map((item) => {
          const total = assessmentResources.filter((resource) => resource.domain === item).length;
          return (
            <button key={item} type="button" className="focus-ring rounded-md border border-clinical-line bg-white p-4 text-left shadow-soft hover:border-purple-200 hover:bg-purple-50" onClick={() => setDomain(item)}>
              <p className="text-xs font-bold uppercase tracking-wide text-purple-700">{total} tools</p>
              <h2 className="mt-2 text-sm font-black text-navy-900">{item}</h2>
            </button>
          );
        })}
      </section>

      <section className="grid gap-6 xl:grid-cols-[0.8fr_1.2fr]">
        <article className="rounded-md border border-clinical-line bg-white p-5 shadow-soft">
          <div className="flex items-start gap-3">
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-md bg-purple-50 text-purple-700"><Sparkles className="h-5 w-5" /></span>
            <div>
              <h2 className="text-lg font-black text-navy-900">AI Assessment Recommendations</h2>
              <p className="mt-1 text-sm leading-6 text-clinical-ink/65">Select a concern and context to see a non-diagnostic assessment pathway.</p>
            </div>
          </div>
          <div className="mt-5 grid gap-4">
            <Select label="Concern" value={selectedConcern} options={[...concerns]} onChange={(value) => setSelectedConcern(value as (typeof concerns)[number])} />
            <Select label="Setting" value={selectedSetting} options={settings} onChange={setSelectedSetting} />
          </div>
          <div className="mt-5 rounded-md bg-clinical-gray p-4 text-sm leading-6 text-clinical-ink/75">
            <p className="font-black text-navy-900">Suggested pathway for {selectedSetting.toLowerCase()}:</p>
            <ul className="mt-2 space-y-2">
              {recommendations.map((item) => <li key={item.id}>- Review {item.title}: {item.useCase}</li>)}
              <li>- Pair screening with parent/teacher interview information, strengths, context, and local referral procedures.</li>
              <li>- If safety risk is present, follow crisis policy immediately instead of routine screening workflow.</li>
            </ul>
          </div>
        </article>

        <article className="rounded-md border border-clinical-line bg-white p-5 shadow-soft">
          <h2 className="text-lg font-black text-navy-900">Clinical Decision Support</h2>
          <div className="mt-4 grid gap-3 md:grid-cols-2">
            {decisionSupportPrompts.map((item) => (
              <p key={item} className="rounded-md bg-clinical-gray p-3 text-sm leading-6 text-clinical-ink/75">{item}</p>
            ))}
          </div>
        </article>
      </section>

      <section className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
        {filtered.map((item) => <AssessmentCard key={item.id} item={item} />)}
      </section>

      <section className="grid gap-6 xl:grid-cols-3">
        {interviewForms.map((form) => (
          <article key={form.title} className="rounded-md border border-clinical-line bg-white p-5 shadow-soft">
            <FileText className="h-5 w-5 text-purple-700" />
            <h2 className="mt-4 text-lg font-black text-navy-900">{form.title}</h2>
            <div className="mt-4 space-y-3">
              {form.prompts.map((prompt) => (
                <div key={prompt} className="rounded-md border border-clinical-line p-3">
                  <p className="text-sm font-semibold text-navy-900">{prompt}</p>
                  <div className="mt-3 h-10 rounded-md bg-clinical-gray print:border print:border-slate-300 print:bg-white" />
                </div>
              ))}
            </div>
          </article>
        ))}
      </section>
    </div>
  );
}

function AssessmentCard({ item }: { item: (typeof assessmentResources)[number] }) {
  return (
    <article className="flex h-full flex-col rounded-md border border-clinical-line bg-white p-5 shadow-soft">
      <div className="flex items-start justify-between gap-3">
        <div>
          <p className="text-xs font-bold uppercase tracking-wide text-purple-700">{item.domain}</p>
          <h2 className="mt-2 text-lg font-black text-navy-900">{item.title}</h2>
          <p className="mt-1 text-xs font-bold text-clinical-ink/55">{item.ageRange}</p>
        </div>
        <span className="rounded-md bg-clinical-gray px-2.5 py-1 text-xs font-bold text-navy-800">{item.access}</span>
      </div>
      <p className="mt-4 text-sm leading-6 text-clinical-ink/75">{item.useCase}</p>
      <div className="mt-4 space-y-3 text-sm leading-6">
        <Info label="Scoring guide" value={item.scoring} />
        <Info label="Interpretation guide" value={item.interpretation} />
        <Info label="Licensing/distribution note" value={item.notes} />
      </div>
      {item.scoreRecommendations?.length ? (
        <div className="mt-4 rounded-md border border-purple-100 bg-purple-50 p-3">
          <p className="text-xs font-bold uppercase tracking-wide text-purple-800">Score-range recommendations</p>
          <ul className="mt-2 space-y-1 text-sm leading-6 text-purple-950">
            {item.scoreRecommendations.map((recommendation) => <li key={recommendation}>- {recommendation}</li>)}
          </ul>
        </div>
      ) : null}
      <div className="mt-4 flex flex-wrap gap-2">
        {item.tags.map((tag) => <span key={tag} className="rounded-md bg-purple-50 px-2.5 py-1 text-xs font-bold text-purple-800">{tag}</span>)}
      </div>
      <div className="mt-5 grid gap-2 sm:grid-cols-2">
        <a className="focus-ring inline-flex items-center justify-center gap-2 rounded-md bg-navy-900 px-4 py-3 text-sm font-semibold text-white hover:bg-navy-800" href={item.officialUrl} target="_blank" rel="noreferrer">
          <ExternalLink className="h-4 w-4" />
          Official
        </a>
        <a className="focus-ring inline-flex items-center justify-center gap-2 rounded-md border border-clinical-line px-4 py-3 text-sm font-semibold text-navy-800 hover:bg-navy-50" href={item.officialUrl} target="_blank" rel="noreferrer">
          <Download className="h-4 w-4" />
          Download/source
        </a>
      </div>
      <SaveToLibraryButton className="mt-2 w-full" resource={{ title: item.title, type: "Assessment Guidance", category: "Assessments", tags: [item.domain, item.ageRange, ...item.tags], content: `${item.useCase}\n\nScoring guide\n${item.scoring}\n\nInterpretation guide\n${item.interpretation}\n\nLicensing/distribution note\n${item.notes}${item.scoreRecommendations?.length ? `\n\nScore-range recommendations\n${item.scoreRecommendations.join("\n")}` : ""}`, fileUrl: item.officialUrl, sourceTool: "Clinical Assessment Center" }} />
      <p className="mt-3 text-xs font-semibold text-clinical-ink/55">Publisher/source: {item.publisher}</p>
    </article>
  );
}

function Info({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-md bg-clinical-gray p-3">
      <p className="text-xs font-bold uppercase tracking-wide text-clinical-ink/55">{label}</p>
      <p className="mt-1 text-clinical-ink/75">{value}</p>
    </div>
  );
}

function Select({ label, value, options, onChange }: { label: string; value: string; options: string[]; onChange: (value: string) => void }) {
  return (
    <label>
      <span className="text-sm font-semibold text-clinical-ink">{label}</span>
      <select className="focus-ring mt-2 w-full rounded-md border border-clinical-line px-3 py-2.5 text-sm" value={value} onChange={(event) => onChange(event.target.value)}>
        {options.map((option) => <option key={option}>{option}</option>)}
      </select>
    </label>
  );
}
