"use client";

import { Download, FileDown, FileText, Save, Search, Sparkles } from "lucide-react";
import { useEffect, useMemo, useState } from "react";
import { documentCategories, documentDefinitions, type DocumentDefinition } from "@/lib/document-center-data";
import { exportPdf, exportWord } from "@/lib/exporters";
import { SaveToLibraryButton } from "@/components/save-to-library-button";

const storageKey = "adaptsw:document-templates";

type Template = {
  id: string;
  title: string;
  documentId: string;
  content: string;
  createdAt: string;
};

export function DocumentsCenter() {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("Clinical Notes");
  const [selectedId, setSelectedId] = useState("soap-note");
  const [values, setValues] = useState<Record<string, string>>({});
  const [draft, setDraft] = useState("");
  const [status, setStatus] = useState("");
  const [loading, setLoading] = useState(false);
  const [templates, setTemplates] = useState<Template[]>([]);
  const selected = documentDefinitions.find((item) => item.id === selectedId) ?? documentDefinitions[0];

  useEffect(() => {
    const stored = window.localStorage.getItem(storageKey);
    if (stored) setTemplates(JSON.parse(stored) as Template[]);
  }, []);

  const filtered = useMemo(() => {
    const normalized = query.trim().toLowerCase();
    return documentDefinitions
      .filter((item) => category === "All" || item.category === category)
      .filter((item) => !normalized || [item.title, item.category, item.purpose, item.sections.join(" ")].join(" ").toLowerCase().includes(normalized));
  }, [category, query]);

  function selectDocument(item: DocumentDefinition) {
    setSelectedId(item.id);
    setCategory(item.category);
    setValues({});
    setDraft(buildTemplateDraft(item));
    setStatus("");
  }

  async function generateDraft() {
    setLoading(true);
    setStatus("");

    const response = await fetch("/api/documents/draft", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ documentId: selected.id, values })
    });
    const data = await response.json();
    setLoading(false);

    if (!response.ok) {
      setStatus(data.error ?? "Unable to draft document.");
      return;
    }

    setDraft(data.content);
  }

  function saveTemplate() {
    if (!draft.trim()) {
      setStatus("Create or edit a template before saving.");
      return;
    }

    const nextTemplates = [
      {
        id: `${selected.id}-${Date.now()}`,
        title: selected.title,
        documentId: selected.id,
        content: draft,
        createdAt: new Date().toLocaleString()
      },
      ...templates
    ].slice(0, 20);

    setTemplates(nextTemplates);
    window.localStorage.setItem(storageKey, JSON.stringify(nextTemplates));
    setStatus("Template saved locally in this browser. Do not save PHI or PII.");
  }

  return (
    <div className="space-y-6">
      <section className="rounded-md border border-purple-200 bg-purple-50 p-5">
        <p className="text-lg font-black leading-7 text-navy-900">No Client Records. No EHR. No PHI Storage. No PII Collection.</p>
        <p className="mt-2 text-sm leading-6 text-purple-950">Generate editable drafts, export files, and save reusable de-identified templates only. Do not enter names, DOBs, IDs, addresses, phone numbers, email addresses, or identifying details.</p>
      </section>

      <section className="rounded-md border border-clinical-line bg-white p-5 shadow-soft">
        <div className="grid gap-4 lg:grid-cols-[1fr_0.5fr]">
          <label>
            <span className="text-sm font-semibold text-clinical-ink">Search documents</span>
            <span className="mt-2 flex items-center gap-2 rounded-md border border-clinical-line px-3 py-2.5">
              <Search className="h-4 w-4 text-clinical-ink/50" />
              <input className="w-full bg-transparent text-sm outline-none" value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search SOAP, DAP, psychosocial, safety plan..." />
            </span>
          </label>
          <label>
            <span className="text-sm font-semibold text-clinical-ink">Category</span>
            <select className="focus-ring mt-2 w-full rounded-md border border-clinical-line px-3 py-2.5 text-sm" value={category} onChange={(event) => setCategory(event.target.value)}>
              <option>All</option>
              {documentCategories.map((item) => <option key={item}>{item}</option>)}
            </select>
          </label>
        </div>
      </section>

      <section className="grid gap-4 md:grid-cols-2 xl:grid-cols-6">
        {documentCategories.map((item) => {
          const total = documentDefinitions.filter((definition) => definition.category === item).length;
          return (
            <button key={item} type="button" className="focus-ring rounded-md border border-clinical-line bg-white p-4 text-left shadow-soft hover:border-purple-200 hover:bg-purple-50" onClick={() => setCategory(item)}>
              <p className="text-xs font-bold uppercase tracking-wide text-purple-700">{total} documents</p>
              <h2 className="mt-2 text-sm font-black leading-5 text-navy-900">{item}</h2>
            </button>
          );
        })}
      </section>

      <section className="grid gap-6 xl:grid-cols-[0.8fr_1.2fr]">
        <div className="space-y-6">
          <div className="rounded-md border border-clinical-line bg-white p-5 shadow-soft">
            <h2 className="text-lg font-black text-navy-900">Document Types</h2>
            <div className="mt-4 space-y-3">
              {filtered.map((item) => (
                <button key={item.id} type="button" className={`focus-ring w-full rounded-md border p-4 text-left ${selected.id === item.id ? "border-purple-300 bg-purple-50" : "border-clinical-line hover:bg-navy-50"}`} onClick={() => selectDocument(item)}>
                  <span className="text-xs font-bold uppercase tracking-wide text-purple-700">{item.category}</span>
                  <span className="mt-1 block text-sm font-black text-navy-900">{item.title}</span>
                  <span className="mt-1 block text-sm leading-6 text-clinical-ink/65">{item.purpose}</span>
                </button>
              ))}
            </div>
          </div>

          <div className="rounded-md border border-clinical-line bg-white p-5 shadow-soft">
            <h2 className="text-lg font-black text-navy-900">Saved Templates</h2>
            <p className="mt-1 text-sm leading-6 text-clinical-ink/65">Local browser templates only. Do not save identifying information.</p>
            <div className="mt-4 space-y-3">
              {templates.length ? templates.map((template) => (
                <button key={template.id} type="button" className="focus-ring w-full rounded-md border border-clinical-line p-3 text-left hover:bg-navy-50" onClick={() => {
                  setSelectedId(template.documentId);
                  setDraft(template.content);
                }}>
                  <span className="block text-sm font-bold text-navy-900">{template.title}</span>
                  <span className="mt-1 block text-xs text-clinical-ink/55">{template.createdAt}</span>
                </button>
              )) : <p className="rounded-md bg-clinical-gray p-3 text-sm text-clinical-ink/65">No templates saved yet.</p>}
            </div>
          </div>
        </div>

        <div className="space-y-6">
          <section className="rounded-md border border-clinical-line bg-white p-5 shadow-soft">
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="text-xs font-bold uppercase tracking-wide text-purple-700">{selected.category}</p>
                <h2 className="mt-1 text-xl font-black text-navy-900">{selected.title}</h2>
                <p className="mt-2 text-sm leading-6 text-clinical-ink/65">{selected.purpose}</p>
              </div>
              <FileText className="h-6 w-6 text-purple-700" />
            </div>
            <div className="mt-5 grid gap-4 md:grid-cols-2">
              {selected.prompts.map((prompt) => (
                <label key={prompt}>
                  <span className="text-sm font-semibold text-clinical-ink">{prompt}</span>
                  <textarea className="focus-ring mt-2 min-h-20 w-full rounded-md border border-clinical-line px-3 py-2.5 text-sm" value={values[prompt] ?? ""} onChange={(event) => setValues({ ...values, [prompt]: event.target.value })} placeholder="Use de-identified details only." />
                </label>
              ))}
            </div>
            <button type="button" className="focus-ring mt-5 inline-flex w-full items-center justify-center gap-2 rounded-md bg-navy-900 px-4 py-3 text-sm font-semibold text-white hover:bg-navy-800 disabled:opacity-70" onClick={generateDraft} disabled={loading}>
              <Sparkles className="h-4 w-4" />
              {loading ? "Drafting..." : "AI-assisted draft"}
            </button>
            {status ? <p className="mt-4 rounded-md bg-navy-50 p-3 text-sm text-navy-800">{status}</p> : null}
          </section>

          <section className="rounded-md border border-clinical-line bg-white p-5 shadow-soft">
            <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <h2 className="text-lg font-black text-navy-900">Editable Draft</h2>
                <p className="mt-1 text-sm text-clinical-ink/65">Edit before exporting. Store final records outside AdaptSW in approved systems.</p>
              </div>
              <div className="flex flex-wrap gap-2">
                <button type="button" className="focus-ring inline-flex items-center gap-2 rounded-md border border-clinical-line px-3 py-2 text-sm font-semibold text-navy-800 hover:bg-navy-50" onClick={() => exportWord(selected.title, draft)} disabled={!draft}>
                  <Download className="h-4 w-4" />
                  Word
                </button>
                <button type="button" className="focus-ring inline-flex items-center gap-2 rounded-md border border-clinical-line px-3 py-2 text-sm font-semibold text-navy-800 hover:bg-navy-50" onClick={() => exportPdf(selected.title, draft)} disabled={!draft}>
                  <FileDown className="h-4 w-4" />
                  PDF
                </button>
                <button type="button" className="focus-ring inline-flex items-center gap-2 rounded-md border border-clinical-line px-3 py-2 text-sm font-semibold text-navy-800 hover:bg-navy-50" onClick={saveTemplate}>
                  <Save className="h-4 w-4" />
                  Save template
                </button>
                {draft ? <SaveToLibraryButton resource={{ title: selected.title, type: selected.title, category: selected.category === "Clinical Notes" ? "Documentation" : selected.category === "Crisis & Safety" ? "Crisis Tools" : selected.category === "School-Based" ? "School Resources" : selected.category === "Planning" && selected.id === "session-plan" ? "Session Plans" : "Documentation", tags: [selected.category, selected.id], content: draft, sourceTool: "Documents Center" }} /> : null}
              </div>
            </div>
            <textarea className="focus-ring mt-5 min-h-[520px] w-full rounded-md border border-clinical-line bg-clinical-gray px-4 py-3 text-sm leading-6" value={draft} onChange={(event) => setDraft(event.target.value)} placeholder="Select a document type, enter de-identified details, and generate a draft." />
          </section>
        </div>
      </section>
    </div>
  );
}

function buildTemplateDraft(definition: DocumentDefinition) {
  return definition.sections.map((section) => `${section}\n[add de-identified ${section.toLowerCase()} content]`).join("\n\n");
}
