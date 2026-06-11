"use client";

import Link from "next/link";
import { ArrowRight, Copy, Download, FileDown, Sparkles } from "lucide-react";
import { useMemo, useState } from "react";
import { exportPdf, exportWord } from "@/lib/exporters";
import { SaveToLibraryButton } from "@/components/save-to-library-button";
import { EvidenceCard } from "@/components/evidence-card";
import { WorkflowNextActions } from "@/components/workflow-next-actions";
import { evidenceForConcern } from "@/lib/evidence";
import { writeWorkflowMemory } from "@/lib/workflow-memory";

type Field = {
  name: string;
  label: string;
  type?: "text" | "textarea" | "select" | "date" | "checkboxes";
  placeholder?: string;
  options?: string[];
};

type Section = {
  title: string;
  items: string[];
};

type RelatedResource = {
  href: string;
  label: string;
  description: string;
};

export function DecisionSupportTool({
  title,
  description,
  fields,
  outputSections,
  relatedResources = [],
  disclaimer
}: {
  title: string;
  description: string;
  fields: Field[];
  outputSections: Section[];
  relatedResources?: RelatedResource[];
  disclaimer?: string;
}) {
  const initialValues = useMemo(() => Object.fromEntries(fields.map((field) => [field.name, ""])) as Record<string, string>, [fields]);
  const [values, setValues] = useState(initialValues);
  const [output, setOutput] = useState("");
  const [status, setStatus] = useState("");

  const completed = fields.filter((field) => values[field.name]?.trim()).length;
  const progress = Math.round((completed / fields.length) * 100);

  function generate() {
    const context = fields
      .filter((field) => values[field.name]?.trim())
      .map((field) => `${field.label}: ${values[field.name]}`)
      .join("\n");

    const draft = [
      `${title}`,
      "",
      "De-identified Context",
      context || "No identifying information entered. Add de-identified context to refine recommendations.",
      "",
      ...outputSections.flatMap((section) => [
        section.title,
        ...section.items.map((item) => `- ${personalize(item, values)}`),
        ""
      ]),
      disclaimer ? `Disclaimer\n- ${disclaimer}` : ""
    ].filter(Boolean).join("\n");

    setOutput(draft);
    writeWorkflowMemory(title, values);
    setStatus("Decision-support draft generated.");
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
    <div className="space-y-6">
      <section className="grid gap-6 xl:grid-cols-[0.95fr_1.05fr]">
        <div className="rounded-md border border-clinical-line bg-white p-5 shadow-soft">
          <div className="mb-5 rounded-md border border-purple-100 bg-purple-50 p-4">
            <div className="flex items-center justify-between gap-3">
              <div>
                <h2 className="text-base font-bold text-navy-900">{title}</h2>
                <p className="mt-1 text-sm leading-6 text-clinical-ink/70">{description}</p>
              </div>
              <span className="rounded-full bg-white px-3 py-1 text-xs font-bold text-purple-800">{progress}%</span>
            </div>
            <div className="mt-3 h-2 rounded-full bg-white">
              <div className="h-2 rounded-full bg-purple-700 transition-all" style={{ width: `${progress}%` }} />
            </div>
          </div>
          <div className="grid gap-4 md:grid-cols-2">
            {fields.map((field) => (
              <label key={field.name} className={field.type === "textarea" ? "block md:col-span-2" : "block"}>
                <span className="text-sm font-semibold text-clinical-ink">{field.label}</span>
                {field.type === "textarea" ? (
                  <textarea className="focus-ring mt-2 min-h-24 w-full rounded-md border border-clinical-line px-3 py-2.5 text-sm" placeholder={field.placeholder} value={values[field.name]} onChange={(event) => setValues({ ...values, [field.name]: event.target.value })} />
                ) : field.type === "select" ? (
                  <select className="focus-ring mt-2 w-full rounded-md border border-clinical-line px-3 py-2.5 text-sm" value={values[field.name]} onChange={(event) => setValues({ ...values, [field.name]: event.target.value })}>
                    <option value="">{field.placeholder ?? "Select"}</option>
                    {(field.options ?? []).map((option) => <option key={option}>{option}</option>)}
                  </select>
                ) : field.type === "checkboxes" ? (
                  <div className="mt-2 grid gap-2 rounded-md border border-clinical-line bg-clinical-gray p-3 sm:grid-cols-2">
                    {(field.options ?? []).map((option) => {
                      const selected = values[field.name]?.split(", ").filter(Boolean) ?? [];
                      const checked = selected.includes(option);
                      return (
                        <label key={option} className="flex items-center gap-2 text-sm font-medium text-clinical-ink/75">
                          <input
                            className="h-4 w-4 rounded border-clinical-line text-purple-700"
                            type="checkbox"
                            checked={checked}
                            onChange={(event) => {
                              const next = event.target.checked ? [...selected, option] : selected.filter((item) => item !== option);
                              setValues({ ...values, [field.name]: next.join(", ") });
                            }}
                          />
                          {option}
                        </label>
                      );
                    })}
                  </div>
                ) : (
                  <input className="focus-ring mt-2 w-full rounded-md border border-clinical-line px-3 py-2.5 text-sm" type={field.type ?? "text"} placeholder={field.placeholder} value={values[field.name]} onChange={(event) => setValues({ ...values, [field.name]: event.target.value })} />
                )}
              </label>
            ))}
          </div>
          <button type="button" className="focus-ring mt-6 inline-flex w-full items-center justify-center gap-2 rounded-md bg-navy-900 px-4 py-3 font-semibold text-white hover:bg-navy-800" onClick={generate}>
            <Sparkles className="h-4 w-4" />
            Generate Decision Support
          </button>
          {status ? <p className="mt-4 rounded-md bg-navy-50 p-3 text-sm text-navy-800">{status}</p> : null}
        </div>

        <div className="rounded-md border border-clinical-line bg-white p-5 shadow-soft">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <h2 className="text-lg font-bold text-navy-900">Decision-Support Output</h2>
              <p className="mt-1 text-sm text-clinical-ink/65">Review and localize before using in district-approved records.</p>
            </div>
            <div className="flex flex-wrap gap-2">
              <button type="button" className="focus-ring inline-flex items-center gap-2 rounded-md border border-clinical-line px-3 py-2 text-sm font-semibold text-navy-800 hover:bg-navy-50" onClick={copyOutput} disabled={!output}>
                <Copy className="h-4 w-4" />
                Copy
              </button>
              <button type="button" className="focus-ring inline-flex items-center gap-2 rounded-md border border-clinical-line px-3 py-2 text-sm font-semibold text-navy-800 hover:bg-navy-50" onClick={() => exportWord(title, output)} disabled={!output}>
                <Download className="h-4 w-4" />
                Word
              </button>
              <button type="button" className="focus-ring inline-flex items-center gap-2 rounded-md border border-clinical-line px-3 py-2 text-sm font-semibold text-navy-800 hover:bg-navy-50" onClick={() => exportPdf(title, output)} disabled={!output}>
                <FileDown className="h-4 w-4" />
                PDF
              </button>
              {output ? <SaveToLibraryButton resource={{ title, type: "Intervention Plan", category: "School Resources", tags: [values.setting, values.severity, values.concernArea].filter(Boolean), content: output, sourceTool: title }} /> : null}
            </div>
          </div>
          <textarea className="focus-ring mt-5 min-h-[520px] w-full rounded-md border border-clinical-line bg-clinical-gray px-4 py-3 text-sm leading-6" placeholder="Generated decision support will appear here." value={output} onChange={(event) => setOutput(event.target.value)} />
        </div>
      </section>

      {output ? <EvidenceCard evidence={evidenceForConcern(values.concernArea || values.mainConcerns || values.concern, values.setting)} /> : null}

      {output ? <WorkflowNextActions source={title} /> : null}

      {relatedResources.length ? (
        <section className="rounded-md border border-clinical-line bg-white p-5 shadow-soft">
          <h2 className="text-lg font-bold text-navy-900">Related AdaptSW Resources</h2>
          <div className="mt-4 grid gap-3 md:grid-cols-2 xl:grid-cols-4">
            {relatedResources.map((resource) => (
              <Link key={resource.href} href={resource.href} className="focus-ring rounded-md border border-clinical-line bg-clinical-gray p-4 hover:border-purple-200 hover:bg-purple-50">
                <span className="block text-sm font-bold text-navy-900">{resource.label}</span>
                <span className="mt-2 block text-sm leading-6 text-clinical-ink/65">{resource.description}</span>
                <span className="mt-3 inline-flex items-center gap-1 text-xs font-bold text-purple-800">Open <ArrowRight className="h-3.5 w-3.5" /></span>
              </Link>
            ))}
          </div>
        </section>
      ) : null}
    </div>
  );
}

function personalize(item: string, values: Record<string, string>) {
  return item
    .replaceAll("{gradeBand}", values.gradeBand || values.grade || "the selected grade band")
    .replaceAll("{concern}", values.concernArea || values.mainConcerns || values.concern || "the identified concern")
    .replaceAll("{setting}", values.setting || "the school setting")
    .replaceAll("{severity}", values.severity || "current severity")
    .replaceAll("{riskLevel}", values.riskLevel || "reported risk level")
    .replaceAll("{diagnosis}", values.diagnosis || "reported or suspected diagnosis")
    .replaceAll("{filters}", values.filters || "selected concern filters")
    .replaceAll("{meetingType}", values.meetingType || "the meeting");
}
