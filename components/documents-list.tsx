"use client";

import { FileText, RefreshCw } from "lucide-react";
import { useEffect, useState } from "react";

type SavedDocument = {
  id: string;
  title: string;
  document_type: string;
  content: string;
  created_at: string;
};

export function DocumentsList() {
  const [documents, setDocuments] = useState<SavedDocument[]>([]);
  const [selected, setSelected] = useState<SavedDocument | null>(null);
  const [status, setStatus] = useState("Loading documents...");

  async function loadDocuments() {
    setStatus("Loading documents...");
    const response = await fetch("/api/documents");
    const data = await response.json();

    if (!response.ok) {
      setStatus(data.error ?? "Unable to load documents.");
      return;
    }

    setDocuments(data.documents);
    setSelected(data.documents[0] ?? null);
    setStatus(data.documents.length ? "" : "No saved documents yet.");
  }

  useEffect(() => {
    loadDocuments();
  }, []);

  return (
    <section className="grid gap-6 xl:grid-cols-[0.8fr_1.2fr]">
      <div className="rounded-md border border-clinical-line bg-white p-5 shadow-soft">
        <div className="flex items-center justify-between gap-3">
          <h2 className="text-lg font-semibold text-navy-900">Saved Documents</h2>
          <button
            type="button"
            aria-label="Refresh documents"
            className="focus-ring rounded-md border border-clinical-line p-2 text-navy-800 hover:bg-navy-50"
            onClick={loadDocuments}
          >
            <RefreshCw className="h-4 w-4" />
          </button>
        </div>
        {status ? <p className="mt-5 rounded-md bg-navy-50 p-3 text-sm text-navy-800">{status}</p> : null}
        <div className="mt-5 space-y-3">
          {documents.map((document) => (
            <button
              type="button"
              key={document.id}
              className="focus-ring flex w-full items-start gap-3 rounded-md border border-clinical-line p-3 text-left hover:bg-navy-50"
              onClick={() => setSelected(document)}
            >
              <FileText className="mt-1 h-4 w-4 text-navy-700" />
              <span>
                <span className="block font-medium text-clinical-ink">{document.title}</span>
                <span className="mt-1 block text-xs uppercase tracking-wide text-clinical-ink/55">
                  {document.document_type.replaceAll("_", " ")}
                </span>
              </span>
            </button>
          ))}
        </div>
      </div>

      <div className="rounded-md border border-clinical-line bg-white p-5 shadow-soft">
        <h2 className="text-lg font-semibold text-navy-900">{selected?.title ?? "Document Preview"}</h2>
        <pre className="mt-5 min-h-[520px] whitespace-pre-wrap rounded-md border border-clinical-line bg-clinical-gray p-4 text-sm leading-6 text-clinical-ink">
          {selected?.content ?? "Select a document to preview it."}
        </pre>
      </div>
    </section>
  );
}
