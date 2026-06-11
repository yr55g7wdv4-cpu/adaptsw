"use client";

import { ClipboardList, RefreshCw } from "lucide-react";
import { useEffect, useState } from "react";
import { exportPdf, exportWord } from "@/lib/exporters";

type Fba = {
  id: string;
  student_name: string;
  age: number | null;
  grade: string | null;
  school: string | null;
  target_behavior: string;
  setting_location: string | null;
  hypothesized_function: string | null;
  generated_fba: string;
  created_at: string;
};

export function FbasList() {
  const [fbas, setFbas] = useState<Fba[]>([]);
  const [selected, setSelected] = useState<Fba | null>(null);
  const [status, setStatus] = useState("Loading saved FBAs...");

  async function loadFbas() {
    setStatus("Loading saved FBAs...");
    const response = await fetch("/api/fbas");
    const data = await response.json();

    if (!response.ok) {
      setStatus(data.error ?? "Unable to load FBAs.");
      return;
    }

    setFbas(data.fbas);
    setSelected(data.fbas[0] ?? null);
    setStatus(data.fbas.length ? "" : "No saved FBAs yet.");
  }

  useEffect(() => {
    loadFbas();
  }, []);

  return (
    <section className="mt-8 grid gap-6 xl:grid-cols-[0.8fr_1.2fr]">
      <div className="rounded-md border border-clinical-line bg-white p-5 shadow-soft">
        <div className="flex items-center justify-between gap-3">
          <h2 className="text-lg font-semibold text-navy-900">Saved FBAs</h2>
          <button
            type="button"
            aria-label="Refresh FBAs"
            className="focus-ring rounded-md border border-clinical-line p-2 text-navy-800 hover:bg-navy-50"
            onClick={loadFbas}
          >
            <RefreshCw className="h-4 w-4" />
          </button>
        </div>
        {status ? <p className="mt-5 rounded-md bg-navy-50 p-3 text-sm text-navy-800">{status}</p> : null}
        <div className="mt-5 space-y-3">
          {fbas.map((fba) => (
            <button
              type="button"
              key={fba.id}
              className="focus-ring flex w-full items-start gap-3 rounded-md border border-clinical-line p-3 text-left hover:bg-navy-50"
              onClick={() => setSelected(fba)}
            >
              <ClipboardList className="mt-1 h-4 w-4 text-navy-700" />
              <span>
                <span className="block font-medium text-clinical-ink">{fba.student_name}</span>
                <span className="mt-1 block text-sm text-clinical-ink/65">{fba.target_behavior}</span>
                <span className="mt-1 block text-xs uppercase tracking-wide text-clinical-ink/55">
                  {new Date(fba.created_at).toLocaleDateString()}
                </span>
              </span>
            </button>
          ))}
        </div>
      </div>

      <div className="rounded-md border border-clinical-line bg-white p-5 shadow-soft">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h2 className="text-lg font-semibold text-navy-900">{selected ? selected.student_name : "FBA Preview"}</h2>
            {selected ? <p className="mt-1 text-sm text-clinical-ink/65">Target behavior: {selected.target_behavior}</p> : null}
          </div>
          {selected ? (
            <div className="flex gap-2">
              <button className="focus-ring rounded-md border border-clinical-line px-3 py-2 text-sm font-medium text-navy-800 hover:bg-navy-50" type="button" onClick={() => exportWord("Functional Behavior Assessment", selected.generated_fba)}>
                Word
              </button>
              <button className="focus-ring rounded-md border border-clinical-line px-3 py-2 text-sm font-medium text-navy-800 hover:bg-navy-50" type="button" onClick={() => exportPdf("Functional Behavior Assessment", selected.generated_fba)}>
                PDF
              </button>
            </div>
          ) : null}
        </div>
        <pre className="mt-5 min-h-[420px] whitespace-pre-wrap rounded-md border border-clinical-line bg-clinical-gray p-4 text-sm leading-6 text-clinical-ink">
          {selected?.generated_fba ?? "Select a saved FBA to preview it."}
        </pre>
      </div>
    </section>
  );
}
