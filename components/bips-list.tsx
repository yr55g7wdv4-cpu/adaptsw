"use client";

import { ClipboardList, RefreshCw } from "lucide-react";
import { useEffect, useState } from "react";
import { exportPdf, exportWord } from "@/lib/exporters";

type Bip = {
  id: string;
  student_name: string;
  age: number | null;
  grade: string | null;
  target_behavior: string;
  function_of_behavior: string | null;
  replacement_behavior: string | null;
  generated_bip: string;
  created_at: string;
};

export function BipsList() {
  const [bips, setBips] = useState<Bip[]>([]);
  const [selected, setSelected] = useState<Bip | null>(null);
  const [status, setStatus] = useState("Loading saved BIPs...");

  async function loadBips() {
    setStatus("Loading saved BIPs...");
    const response = await fetch("/api/bips");
    const data = await response.json();

    if (!response.ok) {
      setStatus(data.error ?? "Unable to load BIPs.");
      return;
    }

    setBips(data.bips);
    setSelected(data.bips[0] ?? null);
    setStatus(data.bips.length ? "" : "No saved BIPs yet.");
  }

  useEffect(() => {
    loadBips();
  }, []);

  return (
    <section className="mt-8 grid gap-6 xl:grid-cols-[0.8fr_1.2fr]">
      <div className="rounded-md border border-clinical-line bg-white p-5 shadow-soft">
        <div className="flex items-center justify-between gap-3">
          <h2 className="text-lg font-semibold text-navy-900">Saved BIPs</h2>
          <button
            type="button"
            aria-label="Refresh BIPs"
            className="focus-ring rounded-md border border-clinical-line p-2 text-navy-800 hover:bg-navy-50"
            onClick={loadBips}
          >
            <RefreshCw className="h-4 w-4" />
          </button>
        </div>
        {status ? <p className="mt-5 rounded-md bg-navy-50 p-3 text-sm text-navy-800">{status}</p> : null}
        <div className="mt-5 space-y-3">
          {bips.map((bip) => (
            <button
              type="button"
              key={bip.id}
              className="focus-ring flex w-full items-start gap-3 rounded-md border border-clinical-line p-3 text-left hover:bg-navy-50"
              onClick={() => setSelected(bip)}
            >
              <ClipboardList className="mt-1 h-4 w-4 text-navy-700" />
              <span>
                <span className="block font-medium text-clinical-ink">{bip.student_name}</span>
                <span className="mt-1 block text-sm text-clinical-ink/65">{bip.target_behavior}</span>
                <span className="mt-1 block text-xs uppercase tracking-wide text-clinical-ink/55">
                  {new Date(bip.created_at).toLocaleDateString()}
                </span>
              </span>
            </button>
          ))}
        </div>
      </div>

      <div className="rounded-md border border-clinical-line bg-white p-5 shadow-soft">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h2 className="text-lg font-semibold text-navy-900">{selected ? selected.student_name : "BIP Preview"}</h2>
            {selected ? <p className="mt-1 text-sm text-clinical-ink/65">Target behavior: {selected.target_behavior}</p> : null}
          </div>
          {selected ? (
            <div className="flex gap-2">
              <button className="focus-ring rounded-md border border-clinical-line px-3 py-2 text-sm font-medium text-navy-800 hover:bg-navy-50" type="button" onClick={() => exportWord("Behavior Intervention Plan", selected.generated_bip)}>
                Word
              </button>
              <button className="focus-ring rounded-md border border-clinical-line px-3 py-2 text-sm font-medium text-navy-800 hover:bg-navy-50" type="button" onClick={() => exportPdf("Behavior Intervention Plan", selected.generated_bip)}>
                PDF
              </button>
            </div>
          ) : null}
        </div>
        <pre className="mt-5 min-h-[420px] whitespace-pre-wrap rounded-md border border-clinical-line bg-clinical-gray p-4 text-sm leading-6 text-clinical-ink">
          {selected?.generated_bip ?? "Select a saved BIP to preview it."}
        </pre>
      </div>
    </section>
  );
}
