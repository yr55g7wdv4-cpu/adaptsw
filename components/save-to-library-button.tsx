"use client";

import { Save, X } from "lucide-react";
import { useState } from "react";
import { libraryCategories, type SaveResourceInput } from "@/lib/saved-resources";

export function SaveToLibraryButton({ resource, className = "" }: { resource: SaveResourceInput; className?: string }) {
  const [open, setOpen] = useState(false);
  const [title, setTitle] = useState(resource.title);
  const [category, setCategory] = useState(resource.category);
  const [tags, setTags] = useState((resource.tags ?? []).join(", "));
  const [notes, setNotes] = useState(resource.notes ?? "");
  const [status, setStatus] = useState("");
  const [saving, setSaving] = useState(false);

  async function save() {
    setSaving(true);
    setStatus("");
    const response = await fetch("/api/saved-resources", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ ...resource, title, category, notes, tags: tags.split(",").map((tag) => tag.trim()).filter(Boolean) })
    });
    const data = await response.json();
    setSaving(false);
    if (!response.ok) {
      setStatus(data.error ?? "Unable to save this resource.");
      return;
    }
    setStatus("Saved to My Library.");
    window.setTimeout(() => setOpen(false), 700);
  }

  return (
    <>
      <button type="button" className={`focus-ring inline-flex items-center justify-center gap-2 rounded-md border border-purple-200 bg-purple-50 px-3 py-2 text-sm font-semibold text-purple-800 hover:bg-purple-100 ${className}`} onClick={() => setOpen(true)}>
        <Save className="h-4 w-4" />
        Save to Library
      </button>
      {open ? (
        <div className="fixed inset-0 z-[70] flex items-center justify-center bg-navy-900/60 p-4">
          <section className="max-h-[92vh] w-full max-w-xl overflow-auto rounded-md bg-white p-5 shadow-2xl">
            <div className="flex items-center justify-between gap-4">
              <div><p className="text-xs font-bold uppercase tracking-wide text-purple-700">My Library</p><h2 className="mt-1 text-xl font-black text-navy-900">Save resource</h2></div>
              <button type="button" aria-label="Close save dialog" className="focus-ring rounded-md border border-clinical-line p-2" onClick={() => setOpen(false)}><X className="h-4 w-4" /></button>
            </div>
            <p className="mt-3 rounded-md bg-amber-50 p-3 text-sm leading-6 text-amber-950">Save de-identified content only. Do not include names, DOBs, IDs, contact information, or other identifying details.</p>
            <div className="mt-5 grid gap-4">
              <Field label="Title"><input className="focus-ring mt-2 w-full rounded-md border border-clinical-line px-3 py-2.5 text-sm" value={title} onChange={(event) => setTitle(event.target.value)} /></Field>
              <Field label="Category"><select className="focus-ring mt-2 w-full rounded-md border border-clinical-line px-3 py-2.5 text-sm" value={category} onChange={(event) => setCategory(event.target.value)}>{libraryCategories.map((item) => <option key={item}>{item}</option>)}</select></Field>
              <Field label="Tags"><input className="focus-ring mt-2 w-full rounded-md border border-clinical-line px-3 py-2.5 text-sm" value={tags} onChange={(event) => setTags(event.target.value)} placeholder="anxiety, elementary, parent support" /></Field>
              <Field label="Notes"><textarea className="focus-ring mt-2 min-h-24 w-full rounded-md border border-clinical-line px-3 py-2.5 text-sm" value={notes} onChange={(event) => setNotes(event.target.value)} placeholder="Optional professional notes" /></Field>
            </div>
            {status ? <p className="mt-4 rounded-md bg-navy-50 p-3 text-sm font-semibold text-navy-800">{status}</p> : null}
            <button type="button" className="focus-ring mt-5 inline-flex w-full items-center justify-center gap-2 rounded-md bg-navy-900 px-4 py-3 text-sm font-semibold text-white hover:bg-navy-800 disabled:opacity-50" onClick={save} disabled={saving || !title.trim()}><Save className="h-4 w-4" />{saving ? "Saving..." : "Save to My Library"}</button>
          </section>
        </div>
      ) : null}
    </>
  );
}

function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return <label><span className="text-sm font-semibold text-clinical-ink">{label}</span>{children}</label>;
}
