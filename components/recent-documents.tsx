"use client";

import { useEffect, useState } from "react";

type RecentDocument = {
  id: string;
  title: string;
  document_type: string;
  created_at: string;
};

export function RecentDocuments() {
  const [documents, setDocuments] = useState<RecentDocument[]>([]);
  const [status, setStatus] = useState("Loading recent SOAP notes...");

  useEffect(() => {
    async function loadDocuments() {
      const response = await fetch("/api/documents");
      const data = await response.json();

      if (!response.ok) {
        setStatus(data.error ?? "Unable to load recent notes.");
        return;
      }

      setDocuments((data.documents ?? []).slice(0, 3));
      setStatus(data.documents?.length ? "" : "No saved SOAP notes yet.");
    }

    loadDocuments();
  }, []);

  return (
    <div className="rounded-md border border-clinical-line bg-white p-6 shadow-soft">
      <div className="flex items-center justify-between gap-4">
        <div>
          <h2 className="text-lg font-semibold text-navy-900">Recent SOAP Notes</h2>
          <p className="mt-1 text-sm text-clinical-ink/65">Saved SOAP notes from your clinical workspace.</p>
        </div>
      </div>
      {status ? <p className="mt-5 rounded-md bg-navy-50 p-3 text-sm text-navy-800">{status}</p> : null}
      <div className="mt-5 divide-y divide-clinical-line">
        {documents.map((document) => (
          <div key={document.id} className="flex items-center justify-between gap-4 py-4">
            <div>
              <p className="font-medium text-clinical-ink">{document.title}</p>
              <p className="mt-1 text-sm text-clinical-ink/60">
                {document.document_type.replaceAll("_", " ")}
              </p>
            </div>
            <span className="rounded-md bg-clinical-gray px-3 py-1 text-xs font-medium text-navy-700">
              {new Date(document.created_at).toLocaleDateString()}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}
