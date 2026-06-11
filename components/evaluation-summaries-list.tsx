"use client";

import { FileText, RefreshCw } from "lucide-react";
import { useEffect, useState } from "react";
import { exportPdf, exportWord } from "@/lib/exporters";

type EvaluationSummary = {
  id: string;
  student_name: string;
  age: number | null;
  grade: string | null;
  school: string | null;
  reason_for_evaluation: string;
  eligibility_category_being_considered: string | null;
  generated_summary: string;
  created_at: string;
};

export function EvaluationSummariesList() {
  const [summaries, setSummaries] = useState<EvaluationSummary[]>([]);
  const [selected, setSelected] = useState<EvaluationSummary | null>(null);
  const [status, setStatus] = useState("Loading saved evaluation summaries...");

  async function loadSummaries() {
    setStatus("Loading saved evaluation summaries...");
    const response = await fetch("/api/evaluation-summaries");
    const data = await response.json();

    if (!response.ok) {
      setStatus(data.error ?? "Unable to load evaluation summaries.");
      return;
    }

    setSummaries(data.evaluationSummaries);
    setSelected(data.evaluationSummaries[0] ?? null);
    setStatus(data.evaluationSummaries.length ? "" : "No saved evaluation summaries yet.");
  }

  useEffect(() => {
    loadSummaries();
  }, []);

  return (
    <section className="mt-8 grid gap-6 xl:grid-cols-[0.8fr_1.2fr]">
      <div className="rounded-md border border-clinical-line bg-white p-5 shadow-soft">
        <div className="flex items-center justify-between gap-3">
          <h2 className="text-lg font-semibold text-navy-900">Saved Evaluation Summaries</h2>
          <button
            type="button"
            aria-label="Refresh evaluation summaries"
            className="focus-ring rounded-md border border-clinical-line p-2 text-navy-800 hover:bg-navy-50"
            onClick={loadSummaries}
          >
            <RefreshCw className="h-4 w-4" />
          </button>
        </div>
        {status ? <p className="mt-5 rounded-md bg-navy-50 p-3 text-sm text-navy-800">{status}</p> : null}
        <div className="mt-5 space-y-3">
          {summaries.map((summary) => (
            <button
              type="button"
              key={summary.id}
              className="focus-ring flex w-full items-start gap-3 rounded-md border border-clinical-line p-3 text-left hover:bg-navy-50"
              onClick={() => setSelected(summary)}
            >
              <FileText className="mt-1 h-4 w-4 text-navy-700" />
              <span>
                <span className="block font-medium text-clinical-ink">{summary.student_name}</span>
                <span className="mt-1 block text-sm text-clinical-ink/65">{summary.reason_for_evaluation}</span>
                <span className="mt-1 block text-xs uppercase tracking-wide text-clinical-ink/55">
                  {new Date(summary.created_at).toLocaleDateString()}
                </span>
              </span>
            </button>
          ))}
        </div>
      </div>

      <div className="rounded-md border border-clinical-line bg-white p-5 shadow-soft">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h2 className="text-lg font-semibold text-navy-900">{selected ? selected.student_name : "Evaluation Summary Preview"}</h2>
            {selected ? <p className="mt-1 text-sm text-clinical-ink/65">Reason: {selected.reason_for_evaluation}</p> : null}
          </div>
          {selected ? (
            <div className="flex gap-2">
              <button className="focus-ring rounded-md border border-clinical-line px-3 py-2 text-sm font-medium text-navy-800 hover:bg-navy-50" type="button" onClick={() => exportWord("Evaluation Summary", selected.generated_summary)}>
                Word
              </button>
              <button className="focus-ring rounded-md border border-clinical-line px-3 py-2 text-sm font-medium text-navy-800 hover:bg-navy-50" type="button" onClick={() => exportPdf("Evaluation Summary", selected.generated_summary)}>
                PDF
              </button>
            </div>
          ) : null}
        </div>
        <pre className="mt-5 min-h-[420px] whitespace-pre-wrap rounded-md border border-clinical-line bg-clinical-gray p-4 text-sm leading-6 text-clinical-ink">
          {selected?.generated_summary ?? "Select a saved evaluation summary to preview it."}
        </pre>
      </div>
    </section>
  );
}
