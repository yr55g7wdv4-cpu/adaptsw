"use client";

import { Download, FileDown, Save, Sparkles } from "lucide-react";
import { useMemo, useState } from "react";
import { exportPdf, exportWord } from "@/lib/exporters";
import { SaveToLibraryButton } from "@/components/save-to-library-button";

type Field = {
  name: string;
  label: string;
  type?: "text" | "textarea" | "number" | "select";
  placeholder?: string;
  options?: string[];
};

export function ClinicalGenerator({
  tool,
  title,
  documentType,
  fields,
  generateEndpoint = "/api/generate",
  saveEndpoint
}: {
  tool: string;
  title: string;
  documentType: string;
  fields: Field[];
  generateEndpoint?: string;
  saveEndpoint?: string;
}) {
  const initialValues = useMemo(
    () => Object.fromEntries(fields.map((field) => [field.name, ""])) as Record<string, string>,
    [fields]
  );
  const [values, setValues] = useState(initialValues);
  const [output, setOutput] = useState("");
  const [status, setStatus] = useState("");
  const [loading, setLoading] = useState(false);
  const fieldGroups = useMemo(() => groupFields(fields), [fields]);
  const completedCount = fields.filter((field) => values[field.name]?.trim()).length;
  const totalCount = fields.length;
  const progress = totalCount ? Math.round((completedCount / totalCount) * 100) : 0;

  async function generate() {
    setLoading(true);
    setStatus("");
    setOutput("");

    const response = await fetch(generateEndpoint, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ tool, values })
    });

    const data = await response.json();
    setLoading(false);

    if (!response.ok) {
      setStatus(data.error ?? "Unable to generate content.");
      return;
    }

    setOutput(data.content);
  }

  async function saveDocument() {
    if (!output) {
      setStatus("Generate a document before saving.");
      return;
    }

    if (documentType === "session_plan") {
      const response = await fetch("/api/session-plans", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          values,
          generatedPlan: output
        })
      });

      const data = await response.json();
      setStatus(response.ok ? data.message ?? "Session plan saved successfully." : data.error ?? "Unable to save session plan.");
      return;
    }

    if (saveEndpoint) {
      const response = await fetch(saveEndpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          values,
          generatedContent: output
        })
      });

      const data = await response.json();
      setStatus(response.ok ? data.message ?? "Saved successfully." : data.error ?? "Unable to save.");
      return;
    }

    const response = await fetch("/api/documents", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        title,
        documentType,
        content: output,
        input: values
      })
    });

    const data = await response.json();
    setStatus(response.ok ? "Document saved." : data.error ?? "Unable to save document.");
  }

  return (
    <div className="grid gap-6 xl:grid-cols-[0.95fr_1.05fr]">
      <section className="rounded-md border border-clinical-line bg-white p-5 shadow-soft">
        <div className="mb-5 rounded-md border border-purple-100 bg-purple-50/70 p-4">
          <div className="flex items-center justify-between gap-3">
            <div>
              <h2 className="text-base font-semibold text-navy-900">{title} Guided Workflow</h2>
              <p className="mt-1 text-sm text-clinical-ink/65">Complete the sections below, then generate a professional draft.</p>
            </div>
            <span className="rounded-full bg-white px-3 py-1 text-xs font-bold text-purple-800">{progress}% complete</span>
          </div>
          <div className="mt-3 h-2 rounded-full bg-white">
            <div className="h-2 rounded-full bg-purple-600 transition-all" style={{ width: `${progress}%` }} />
          </div>
        </div>

        <div className="space-y-4">
          {fieldGroups.map((group) => (
            <section key={group.title} className="rounded-md border border-clinical-line bg-clinical-gray/70 p-4">
              <div className="flex items-center justify-between gap-3">
                <div>
                  <h3 className="text-sm font-semibold uppercase tracking-wide text-navy-700">{group.title}</h3>
                  <p className="mt-1 text-xs text-clinical-ink/60">{group.description}</p>
                </div>
                <span className="rounded-full bg-white px-2.5 py-1 text-xs font-semibold text-navy-700">
                  {group.fields.filter((field) => values[field.name]?.trim()).length}/{group.fields.length}
                </span>
              </div>
              <div className="mt-4 space-y-4">
                {group.fields.map((field) => (
                  <label key={field.name} className="block">
                    <span className="text-sm font-medium text-clinical-ink">{field.label}</span>
                    {field.type === "textarea" ? (
                      <textarea
                        className="focus-ring mt-2 min-h-28 w-full rounded-md border border-clinical-line bg-white px-3 py-2.5"
                        placeholder={field.placeholder}
                        value={values[field.name]}
                        onChange={(event) => setValues({ ...values, [field.name]: event.target.value })}
                      />
                    ) : field.type === "select" ? (
                      <select
                        className="focus-ring mt-2 w-full rounded-md border border-clinical-line bg-white px-3 py-2.5"
                        value={values[field.name]}
                        onChange={(event) => setValues({ ...values, [field.name]: event.target.value })}
                      >
                        <option value="">{field.placeholder ?? "Select an option"}</option>
                        {(field.options ?? []).map((option) => (
                          <option key={option} value={option}>
                            {option}
                          </option>
                        ))}
                      </select>
                    ) : (
                      <input
                        className="focus-ring mt-2 w-full rounded-md border border-clinical-line bg-white px-3 py-2.5"
                        type={field.type ?? "text"}
                        placeholder={field.placeholder}
                        value={values[field.name]}
                        onChange={(event) => setValues({ ...values, [field.name]: event.target.value })}
                      />
                    )}
                    {field.placeholder ? <span className="mt-1 block text-xs text-clinical-ink/55">Example: {field.placeholder}</span> : null}
                  </label>
                ))}
              </div>
            </section>
          ))}
        </div>
        <button
          type="button"
          className="focus-ring mt-6 inline-flex w-full items-center justify-center gap-2 rounded-md bg-navy-900 px-4 py-3 font-medium text-white hover:bg-navy-800 disabled:cursor-not-allowed disabled:opacity-70"
          onClick={generate}
          disabled={loading}
        >
          <Sparkles className="h-4 w-4" />
          {loading ? "Generating..." : "Generate"}
        </button>
        {status ? <p className="mt-4 rounded-md bg-navy-50 p-3 text-sm text-navy-800">{status}</p> : null}
      </section>

      <section className="rounded-md border border-clinical-line bg-white p-5 shadow-soft">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h2 className="text-lg font-semibold text-navy-900">Generated Draft</h2>
            <p className="mt-1 text-sm text-clinical-ink/65">Review and edit before using in district-approved records outside AdaptSW.</p>
          </div>
          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              className="focus-ring inline-flex items-center gap-2 rounded-md border border-clinical-line px-3 py-2 text-sm font-medium text-navy-800 hover:bg-navy-50"
              onClick={() => exportWord(title, output)}
              disabled={!output}
            >
              <Download className="h-4 w-4" />
              Word
            </button>
            <button
              type="button"
              className="focus-ring inline-flex items-center gap-2 rounded-md border border-clinical-line px-3 py-2 text-sm font-medium text-navy-800 hover:bg-navy-50"
              onClick={() => exportPdf(title, output)}
              disabled={!output}
            >
              <FileDown className="h-4 w-4" />
              PDF
            </button>
            <button
              type="button"
              className="focus-ring inline-flex items-center gap-2 rounded-md border border-clinical-line px-3 py-2 text-sm font-medium text-navy-800 hover:bg-navy-50"
              onClick={saveDocument}
              disabled={!output}
            >
              <Save className="h-4 w-4" />
              Save
            </button>
            {output ? <SaveToLibraryButton resource={{ title, type: documentType === "session_plan" ? "Session Plan" : "Documentation", category: documentType === "session_plan" ? "Session Plans" : "Documentation", tags: [documentType.replaceAll("_", " ")], content: output, sourceTool: title }} /> : null}
          </div>
        </div>
        <textarea
          className="focus-ring mt-5 min-h-[460px] w-full rounded-md border border-clinical-line bg-clinical-gray px-4 py-3 text-sm leading-6"
          placeholder="Generated content will appear here."
          value={output}
          onChange={(event) => setOutput(event.target.value)}
        />
      </section>
    </div>
  );
}

function groupFields(fields: Field[]) {
  const groups = [
    { title: "Student Overview", description: "De-identified age, grade, and school context.", fields: [] as Field[] },
    { title: "School Functioning", description: "Academic, attendance, classroom, and educational functioning.", fields: [] as Field[] },
    { title: "Family Input", description: "Caregiver, home, developmental, medical, and support context.", fields: [] as Field[] },
    { title: "Concerns", description: "Presenting concerns, behavior patterns, symptoms, and barriers.", fields: [] as Field[] },
    { title: "Strengths", description: "Protective factors, skills, relationships, and motivators.", fields: [] as Field[] },
    { title: "Interventions Tried", description: "Supports, services, strategies, and prior response.", fields: [] as Field[] },
    { title: "Generate", description: "Plan, recommendations, goals, and requested output details.", fields: [] as Field[] }
  ];

  fields.forEach((field) => {
    const key = `${field.name} ${field.label}`.toLowerCase();
    const target =
      key.includes("student") || key.includes("age") || key.includes("grade") || key.includes("school") || key.includes("diagnosis") || key.includes("eligibility") ? groups[0] :
      key.includes("academic") || key.includes("attendance") || key.includes("teacher") || key.includes("classroom") || key.includes("education") || key.includes("setting") || key.includes("performance") ? groups[1] :
      key.includes("parent") || key.includes("guardian") || key.includes("family") || key.includes("home") || key.includes("developmental") || key.includes("medical") ? groups[2] :
      key.includes("concern") || key.includes("problem") || key.includes("behavior") || key.includes("trigger") || key.includes("antecedent") || key.includes("consequence") || key.includes("function") || key.includes("duration") || key.includes("frequency") || key.includes("intensity") || key.includes("risk") ? groups[3] :
      key.includes("strength") || key.includes("protective") ? groups[4] :
      key.includes("intervention") || key.includes("service") || key.includes("support") || key.includes("tried") || key.includes("reinforcement") || key.includes("response") ? groups[5] :
      groups[6];

    target.fields.push(field);
  });

  return groups.filter((group) => group.fields.length);
}
