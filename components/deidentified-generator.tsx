"use client";

import { Copy, Download, FileDown, Sparkles } from "lucide-react";
import { useMemo, useState } from "react";
import { exportPdf, exportWord } from "@/lib/exporters";
import { PrivacyWarning } from "@/components/privacy-warning";

type Field = {
  name: string;
  label: string;
  type?: "text" | "textarea" | "number" | "select";
  placeholder?: string;
  options?: string[];
};

export function DeidentifiedGenerator({
  kind,
  title,
  description,
  fields
}: {
  kind: string;
  title: string;
  description: string;
  fields: Field[];
}) {
  const initialValues = useMemo(() => Object.fromEntries(fields.map((field) => [field.name, ""])) as Record<string, string>, [fields]);
  const [values, setValues] = useState(initialValues);
  const [output, setOutput] = useState("");
  const [status, setStatus] = useState("");
  const [loading, setLoading] = useState(false);

  async function generate() {
    setLoading(true);
    setStatus("");
    setOutput("");

    const response = await fetch("/api/toolkit-generate", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ kind, values })
    });

    const data = await response.json();
    setLoading(false);

    if (!response.ok) {
      setStatus(data.error ?? "Unable to generate draft.");
      return;
    }

    setOutput(data.content);
  }

  async function copyOutput() {
    if (!output) {
      setStatus("Generate a draft before copying.");
      return;
    }

    await navigator.clipboard.writeText(output);
    setStatus("Copied.");
  }

  return (
    <div>
      <PrivacyWarning />
      <div className="grid gap-6 xl:grid-cols-[0.95fr_1.05fr]">
        <section className="rounded-md border border-clinical-line bg-white p-5 shadow-soft">
          <p className="mb-5 text-sm leading-6 text-clinical-ink/70">{description}</p>
          <div className="space-y-5">
            {fields.map((field) => (
              <label key={field.name} className="block">
                <span className="text-sm font-medium text-clinical-ink">{field.label}</span>
                {field.type === "textarea" ? (
                  <textarea
                    className="focus-ring mt-2 min-h-28 w-full rounded-md border border-clinical-line px-3 py-2.5"
                    placeholder={field.placeholder}
                    value={values[field.name]}
                    onChange={(event) => setValues({ ...values, [field.name]: event.target.value })}
                  />
                ) : field.type === "select" ? (
                  <select
                    className="focus-ring mt-2 w-full rounded-md border border-clinical-line px-3 py-2.5"
                    value={values[field.name]}
                    onChange={(event) => setValues({ ...values, [field.name]: event.target.value })}
                  >
                    <option value="">{field.placeholder ?? "Select an option"}</option>
                    {(field.options ?? []).map((option) => (
                      <option key={option} value={option}>{option}</option>
                    ))}
                  </select>
                ) : (
                  <input
                    className="focus-ring mt-2 w-full rounded-md border border-clinical-line px-3 py-2.5"
                    type={field.type ?? "text"}
                    placeholder={field.placeholder}
                    value={values[field.name]}
                    onChange={(event) => setValues({ ...values, [field.name]: event.target.value })}
                  />
                )}
              </label>
            ))}
          </div>
          <button
            type="button"
            className="focus-ring mt-6 inline-flex w-full items-center justify-center gap-2 rounded-md bg-navy-900 px-4 py-3 font-medium text-white hover:bg-navy-800 disabled:cursor-not-allowed disabled:opacity-70"
            onClick={generate}
            disabled={loading}
          >
            <Sparkles className="h-4 w-4" />
            {loading ? "Generating..." : "Generate Draft"}
          </button>
          {status ? <p className="mt-4 rounded-md bg-navy-50 p-3 text-sm text-navy-800">{status}</p> : null}
        </section>

        <section className="rounded-md border border-clinical-line bg-white p-5 shadow-soft">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <h2 className="text-lg font-semibold text-navy-900">Generated Draft</h2>
              <p className="mt-1 text-sm text-clinical-ink/65">Review, edit, and localize before using.</p>
            </div>
            <div className="flex flex-wrap gap-2">
              <button type="button" className="focus-ring inline-flex items-center gap-2 rounded-md border border-clinical-line px-3 py-2 text-sm font-medium text-navy-800 hover:bg-navy-50" onClick={copyOutput} disabled={!output}>
                <Copy className="h-4 w-4" />
                Copy
              </button>
              <button type="button" className="focus-ring inline-flex items-center gap-2 rounded-md border border-clinical-line px-3 py-2 text-sm font-medium text-navy-800 hover:bg-navy-50" onClick={() => exportWord(title, output)} disabled={!output}>
                <Download className="h-4 w-4" />
                Word
              </button>
              <button type="button" className="focus-ring inline-flex items-center gap-2 rounded-md border border-clinical-line px-3 py-2 text-sm font-medium text-navy-800 hover:bg-navy-50" onClick={() => exportPdf(title, output)} disabled={!output}>
                <FileDown className="h-4 w-4" />
                PDF
              </button>
            </div>
          </div>
          <textarea
            className="focus-ring mt-5 min-h-[520px] w-full rounded-md border border-clinical-line bg-clinical-gray px-4 py-3 text-sm leading-6"
            placeholder="Generated draft will appear here."
            value={output}
            onChange={(event) => setOutput(event.target.value)}
          />
        </section>
      </div>
    </div>
  );
}
