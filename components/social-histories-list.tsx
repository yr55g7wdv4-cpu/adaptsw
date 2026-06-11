"use client";

import { FileText, RefreshCw } from "lucide-react";
import { useEffect, useState } from "react";
import { exportPdf, exportWord } from "@/lib/exporters";

type SocialHistory = {
  id: string;
  student_name: string;
  age: number | null;
  grade: string | null;
  reason_for_referral: string;
  generated_report: string;
  created_at: string;
};

export function SocialHistoriesList() {
  const [histories, setHistories] = useState<SocialHistory[]>([]);
  const [selected, setSelected] = useState<SocialHistory | null>(null);
  const [status, setStatus] = useState("Loading saved social histories...");

  async function loadHistories() {
    setStatus("Loading saved social histories...");
    const response = await fetch("/api/social-histories");
    const data = await response.json();

    if (!response.ok) {
      setStatus(data.error ?? "Unable to load social histories.");
      return;
    }

    setHistories(data.socialHistories);
    setSelected(data.socialHistories[0] ?? null);
    setStatus(data.socialHistories.length ? "" : "No saved social histories yet.");
  }

  useEffect(() => {
    loadHistories();
  }, []);

  return (
    <section className="mt-8 grid gap-6 xl:grid-cols-[0.8fr_1.2fr]">
      <div className="rounded-md border border-clinical-line bg-white p-5 shadow-soft">
        <div className="flex items-center justify-between gap-3">
          <h2 className="text-lg font-semibold text-navy-900">Saved Social Histories</h2>
          <button
            type="button"
            aria-label="Refresh social histories"
            className="focus-ring rounded-md border border-clinical-line p-2 text-navy-800 hover:bg-navy-50"
            onClick={loadHistories}
          >
            <RefreshCw className="h-4 w-4" />
          </button>
        </div>
        {status ? <p className="mt-5 rounded-md bg-navy-50 p-3 text-sm text-navy-800">{status}</p> : null}
        <div className="mt-5 space-y-3">
          {histories.map((history) => (
            <button
              type="button"
              key={history.id}
              className="focus-ring flex w-full items-start gap-3 rounded-md border border-clinical-line p-3 text-left hover:bg-navy-50"
              onClick={() => setSelected(history)}
            >
              <FileText className="mt-1 h-4 w-4 text-navy-700" />
              <span>
                <span className="block font-medium text-clinical-ink">{history.student_name}</span>
                <span className="mt-1 block text-sm text-clinical-ink/65">
                  {history.grade || "School history"}
                </span>
                <span className="mt-1 block text-xs uppercase tracking-wide text-clinical-ink/55">
                  {new Date(history.created_at).toLocaleDateString()}
                </span>
              </span>
            </button>
          ))}
        </div>
      </div>

      <div className="rounded-md border border-clinical-line bg-white p-5 shadow-soft">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h2 className="text-lg font-semibold text-navy-900">{selected ? selected.student_name : "Social History Preview"}</h2>
            {selected ? <p className="mt-1 text-sm text-clinical-ink/65">Referral: {selected.reason_for_referral}</p> : null}
          </div>
          {selected ? (
            <div className="flex gap-2">
              <button className="focus-ring rounded-md border border-clinical-line px-3 py-2 text-sm font-medium text-navy-800 hover:bg-navy-50" type="button" onClick={() => exportWord("School Social History", selected.generated_report)}>
                Word
              </button>
              <button className="focus-ring rounded-md border border-clinical-line px-3 py-2 text-sm font-medium text-navy-800 hover:bg-navy-50" type="button" onClick={() => exportPdf("School Social History", selected.generated_report)}>
                PDF
              </button>
            </div>
          ) : null}
        </div>
        <pre className="mt-5 min-h-[420px] whitespace-pre-wrap rounded-md border border-clinical-line bg-clinical-gray p-4 text-sm leading-6 text-clinical-ink">
          {selected?.generated_report ?? "Select a saved social history to preview it."}
        </pre>
      </div>
    </section>
  );
}
