"use client";

import { Download, ExternalLink, FileDown, Printer, Search, Star, Trash2, X } from "lucide-react";
import { useEffect, useMemo, useState } from "react";
import { exportPdf, exportWord } from "@/lib/exporters";
import { libraryCategories, type SavedResource } from "@/lib/saved-resources";

export function MyLibrary() {
  const [resources, setResources] = useState<SavedResource[]>([]);
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("All Categories");
  const [type, setType] = useState("All Types");
  const [date, setDate] = useState("All Dates");
  const [sort, setSort] = useState("Newest");
  const [open, setOpen] = useState<SavedResource | null>(null);
  const [status, setStatus] = useState("Loading your library...");

  useEffect(() => { load(); }, []);

  async function load() {
    const response = await fetch("/api/saved-resources");
    const data = await response.json();
    if (!response.ok) { setStatus(data.error ?? "Unable to load your library."); return; }
    setResources(data.resources ?? []);
    setStatus("");
  }

  const types = useMemo(() => ["All Types", ...Array.from(new Set(resources.map((item) => item.type))).sort()], [resources]);
  const filtered = useMemo(() => resources.filter((item) => {
    const haystack = [item.title, item.type, item.category, item.tags.join(" "), item.notes, item.source_tool].join(" ").toLowerCase();
    const saved = new Date(item.created_at).getTime();
    const days = (Date.now() - saved) / 86400000;
    return (!query.trim() || haystack.includes(query.trim().toLowerCase()))
      && (category === "All Categories" || item.category === category)
      && (type === "All Types" || item.type === type)
      && (date === "All Dates" || (date === "Last 7 days" && days <= 7) || (date === "Last 30 days" && days <= 30));
  }).sort((a, b) => sort === "Newest" ? Date.parse(b.created_at) - Date.parse(a.created_at) : Date.parse(a.created_at) - Date.parse(b.created_at)), [category, date, query, resources, sort, type]);

  const favorites = resources.filter((item) => item.is_favorite).slice(0, 4);
  const recent = [...resources].sort((a, b) => Date.parse(b.created_at) - Date.parse(a.created_at)).slice(0, 4);

  async function update(id: string, changes: Partial<SavedResource>) {
    const response = await fetch(`/api/saved-resources/${id}`, { method: "PATCH", headers: { "Content-Type": "application/json" }, body: JSON.stringify(changes) });
    const data = await response.json();
    if (response.ok) setResources((current) => current.map((item) => item.id === id ? data.resource : item));
  }

  async function remove(id: string) {
    const response = await fetch(`/api/saved-resources/${id}`, { method: "DELETE" });
    if (response.ok) { setResources((current) => current.filter((item) => item.id !== id)); if (open?.id === id) setOpen(null); }
  }

  return (
    <div className="space-y-6">
      <section className="grid gap-4 md:grid-cols-3">
        <Summary label="Total saved resources" value={resources.length} />
        <Summary label="Favorite resources" value={resources.filter((item) => item.is_favorite).length} />
        <Summary label="Saved this month" value={resources.filter((item) => (Date.now() - Date.parse(item.created_at)) / 86400000 <= 30).length} />
      </section>

      <section className="rounded-md border border-clinical-line bg-white p-5 shadow-soft">
        <div className="grid gap-4 lg:grid-cols-[1.2fr_0.55fr_0.45fr_0.45fr_0.4fr]">
          <label><span className="text-sm font-semibold text-clinical-ink">Search</span><span className="mt-2 flex items-center gap-2 rounded-md border border-clinical-line px-3 py-2.5"><Search className="h-4 w-4 text-clinical-ink/50" /><input className="w-full bg-transparent text-sm outline-none" value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search titles, tags, notes, tools..." /></span></label>
          <Select label="Category" value={category} options={["All Categories", ...libraryCategories]} onChange={setCategory} />
          <Select label="Date" value={date} options={["All Dates", "Last 7 days", "Last 30 days"]} onChange={setDate} />
          <Select label="Type" value={type} options={types} onChange={setType} />
          <Select label="Sort" value={sort} options={["Newest", "Oldest"]} onChange={setSort} />
        </div>
      </section>

      {favorites.length ? <Shelf title="Favorites" items={favorites} onOpen={setOpen} /> : null}
      {recent.length ? <Shelf title="Recently Saved" items={recent} onOpen={setOpen} /> : null}

      {status ? <p className="rounded-md bg-navy-50 p-4 text-sm text-navy-800">{status}</p> : null}
      <section className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
        {filtered.map((item) => <LibraryCard key={item.id} item={item} onOpen={() => setOpen(item)} onFavorite={() => update(item.id, { is_favorite: !item.is_favorite })} onDelete={() => remove(item.id)} />)}
      </section>
      {!status && !filtered.length ? resources.length ? <p className="rounded-lg border border-dashed border-clinical-line bg-white p-10 text-center text-clinical-ink/60">No saved resources match these filters.</p> : <section className="rounded-lg border border-dashed border-purple-200 bg-white p-10 text-center shadow-soft"><Download className="mx-auto h-9 w-9 text-purple-400" /><h2 className="mt-4 text-xl font-black text-navy-900">Your Library is Empty</h2><p className="mx-auto mt-2 max-w-xl text-sm leading-6 text-clinical-ink/60">Save AI-generated responses, worksheets, handouts, assessments, toolkits, documents, and professional development materials here.</p><a href="/resources" className="focus-ring mt-5 inline-flex rounded-lg bg-gradient-to-r from-purple-700 to-indigo-700 px-4 py-3 text-sm font-bold text-white">Browse Resources</a></section> : null}

      {open ? <ResourceModal item={open} onClose={() => setOpen(null)} onNotes={(notes) => { update(open.id, { notes }); setOpen({ ...open, notes }); }} /> : null}
    </div>
  );
}

function LibraryCard({ item, onOpen, onFavorite, onDelete }: { item: SavedResource; onOpen: () => void; onFavorite: () => void; onDelete: () => void }) {
  return <article className="flex h-full flex-col rounded-md border border-clinical-line bg-white p-5 shadow-soft">
    <div className="flex items-start justify-between gap-3"><div><span className="rounded-md bg-purple-50 px-2.5 py-1 text-xs font-bold text-purple-800">{item.type}</span><h2 className="mt-3 text-lg font-black text-navy-900">{item.title}</h2><p className="mt-1 text-xs font-semibold text-clinical-ink/55">{item.category} / {new Date(item.created_at).toLocaleDateString()}</p></div><button type="button" aria-label="Toggle favorite" className="focus-ring rounded-md p-2 hover:bg-navy-50" onClick={onFavorite}><Star className={`h-5 w-5 ${item.is_favorite ? "fill-amber-400 text-amber-500" : "text-clinical-ink/35"}`} /></button></div>
    <div className="mt-4 flex flex-wrap gap-2">{item.tags.map((tag) => <span key={tag} className="rounded-md bg-clinical-gray px-2 py-1 text-xs font-semibold text-clinical-ink/65">{tag}</span>)}</div>
    {item.notes ? <p className="mt-4 line-clamp-3 text-sm leading-6 text-clinical-ink/70">{item.notes}</p> : null}
    <div className="mt-auto grid gap-2 pt-5 sm:grid-cols-2">
      <button type="button" className="focus-ring inline-flex items-center justify-center gap-2 rounded-md border border-clinical-line px-3 py-2 text-sm font-semibold text-navy-800" onClick={onOpen}><ExternalLink className="h-4 w-4" />Open</button>
      <button type="button" className="focus-ring inline-flex items-center justify-center gap-2 rounded-md border border-clinical-line px-3 py-2 text-sm font-semibold text-navy-800" onClick={() => exportPdf(item.title, item.content)}><FileDown className="h-4 w-4" />PDF</button>
      <button type="button" className="focus-ring inline-flex items-center justify-center gap-2 rounded-md border border-clinical-line px-3 py-2 text-sm font-semibold text-navy-800" onClick={() => exportWord(item.title, item.content)}><Download className="h-4 w-4" />Word</button>
      <button type="button" className="focus-ring inline-flex items-center justify-center gap-2 rounded-md border border-red-100 px-3 py-2 text-sm font-semibold text-red-700" onClick={onDelete}><Trash2 className="h-4 w-4" />Delete</button>
    </div>
  </article>;
}

function ResourceModal({ item, onClose, onNotes }: { item: SavedResource; onClose: () => void; onNotes: (notes: string) => void }) {
  const isImage = Boolean(item.file_url?.match(/\.(png|jpe?g|webp|svg)(\?.*)?$/i));
  return <div className="fixed inset-0 z-[70] flex items-center justify-center bg-navy-900/65 p-4"><section className="max-h-[92vh] w-full max-w-4xl overflow-auto rounded-md bg-white p-5 shadow-2xl"><div className="flex items-start justify-between gap-4"><div><p className="text-xs font-bold uppercase tracking-wide text-purple-700">{item.category}</p><h2 className="mt-1 text-xl font-black text-navy-900">{item.title}</h2></div><button type="button" className="focus-ring rounded-md border border-clinical-line p-2" onClick={onClose}><X className="h-4 w-4" /></button></div>{isImage ? <img src={item.file_url!} alt="" className="mx-auto mt-5 max-h-[55vh] max-w-full object-contain" /> : <pre className="mt-5 whitespace-pre-wrap rounded-md bg-clinical-gray p-4 text-sm leading-6 text-clinical-ink/75">{item.content}</pre>}{item.file_url && !isImage ? <a className="focus-ring mt-4 inline-flex items-center gap-2 rounded-md border border-clinical-line px-4 py-2.5 text-sm font-semibold text-purple-800" href={item.file_url} target={item.file_url.startsWith("http") ? "_blank" : undefined} rel="noreferrer"><ExternalLink className="h-4 w-4" />Open original resource</a> : null}<label className="mt-5 block"><span className="text-sm font-semibold text-clinical-ink">Notes</span><textarea className="focus-ring mt-2 min-h-24 w-full rounded-md border border-clinical-line px-3 py-2 text-sm" value={item.notes} onChange={(event) => onNotes(event.target.value)} /></label><div className="mt-4 grid gap-2 sm:grid-cols-3"><button type="button" className="focus-ring rounded-md bg-navy-900 px-3 py-2.5 text-sm font-semibold text-white" onClick={() => exportWord(item.title, item.content)}>Download Word</button><button type="button" className="focus-ring rounded-md bg-purple-700 px-3 py-2.5 text-sm font-semibold text-white" onClick={() => exportPdf(item.title, item.content)}>Download PDF</button><button type="button" className="focus-ring inline-flex items-center justify-center gap-2 rounded-md border border-clinical-line px-3 py-2.5 text-sm font-semibold text-navy-800" onClick={() => printItem(item)}><Printer className="h-4 w-4" />Print</button></div></section></div>;
}

function Shelf({ title, items, onOpen }: { title: string; items: SavedResource[]; onOpen: (item: SavedResource) => void }) { return <section><h2 className="text-lg font-black text-navy-900">{title}</h2><div className="mt-3 grid gap-3 sm:grid-cols-2 xl:grid-cols-4">{items.map((item) => <button key={item.id} type="button" className="focus-ring rounded-md border border-clinical-line bg-white p-4 text-left shadow-soft hover:bg-purple-50" onClick={() => onOpen(item)}><p className="text-xs font-bold uppercase text-purple-700">{item.category}</p><p className="mt-2 font-bold text-navy-900">{item.title}</p></button>)}</div></section>; }
function Summary({ label, value }: { label: string; value: number }) { return <div className="rounded-md border border-clinical-line bg-white p-5 shadow-soft"><p className="text-3xl font-black text-navy-900">{value}</p><p className="mt-1 text-sm font-semibold text-clinical-ink/60">{label}</p></div>; }
function Select({ label, value, options, onChange }: { label: string; value: string; options: readonly string[]; onChange: (value: string) => void }) { return <label><span className="text-sm font-semibold text-clinical-ink">{label}</span><select className="focus-ring mt-2 w-full rounded-md border border-clinical-line px-3 py-2.5 text-sm" value={value} onChange={(event) => onChange(event.target.value)}>{options.map((option) => <option key={option}>{option}</option>)}</select></label>; }
function printItem(item: SavedResource) { const win = window.open("", "_blank", "width=900,height=1100"); if (!win) return; win.document.write(`<html><head><title>${item.title}</title><style>body{font-family:Arial;padding:32px;color:#172033;line-height:1.55}pre{white-space:pre-wrap;font-family:Arial}img{max-width:100%}</style></head><body><h1>${item.title}</h1>${item.file_url ? `<img src="${item.file_url}" />` : `<pre>${escapeHtml(item.content)}</pre>`}</body></html>`); win.document.close(); setTimeout(() => win.print(), 250); }
function escapeHtml(value: string) { return value.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;"); }
