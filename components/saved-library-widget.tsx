"use client";

import Link from "next/link";
import { ArrowRight, Download, FileDown, FolderOpen, Search, Star } from "lucide-react";
import { useEffect, useState } from "react";
import { exportPdf, exportWord } from "@/lib/exporters";
import type { SavedResource } from "@/lib/saved-resources";

const libraryHref = "/professional-development-center#my-pd-coach-library";

export function SavedLibraryWidget() {
  const [resources, setResources] = useState<SavedResource[]>([]);

  useEffect(() => {
    fetch("/api/saved-resources")
      .then((response) => response.ok ? response.json() : { resources: [] })
      .then((data) => setResources(data.resources ?? []));
  }, []);

  const recent = [...resources].sort((a, b) => Date.parse(b.created_at) - Date.parse(a.created_at)).slice(0, 5);
  const pdCoachTotal = resources.filter((item) => item.category === "Ask PD Coach Results" || item.source_tool === "Ask PD Coach 3.0").length;
  const favoriteTotal = resources.filter((item) => item.is_favorite).length;
  const recentlyAdded = resources.filter((item) => (Date.now() - Date.parse(item.created_at)) / 86400000 <= 30).length;

  return (
    <section className="overflow-hidden rounded-md border border-purple-200 bg-white shadow-soft">
      <div className="grid gap-5 border-b border-purple-100 bg-purple-50 p-5 lg:grid-cols-[1fr_auto] lg:items-center">
        <div>
          <div className="flex items-center gap-2 text-purple-700"><FolderOpen className="h-5 w-5" /><span className="text-xs font-bold uppercase tracking-wide">Professional Development Center</span></div>
          <h2 className="mt-2 text-2xl font-black text-navy-900">My PD Coach Library</h2>
          <p className="mt-2 max-w-4xl text-sm leading-6 text-purple-950">Access your saved PD Coach responses, worksheets, posters, handouts, assessments, and generated resources.</p>
        </div>
        <Link href={libraryHref} className="focus-ring inline-flex items-center justify-center gap-2 rounded-md bg-navy-900 px-5 py-3 text-sm font-semibold text-white hover:bg-navy-800">Open Full Library<ArrowRight className="h-4 w-4" /></Link>
      </div>

      <div className="p-5">
        <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
          <Metric label="Total Saved Resources" value={resources.length} />
          <Metric label="PD Coach Responses" value={pdCoachTotal} />
          <Metric label="Favorites" value={favoriteTotal} icon={<Star className="h-4 w-4 fill-amber-400 text-amber-500" />} />
          <Metric label="Recently Added" value={recentlyAdded} />
        </div>

        <div className="mt-5 grid gap-2 sm:grid-cols-2 xl:grid-cols-4">
          <Link href={libraryHref} className="focus-ring inline-flex items-center justify-center gap-2 rounded-md border border-clinical-line px-4 py-2.5 text-sm font-semibold text-navy-800 hover:bg-navy-50">Open Full Library</Link>
          <Link href={`${libraryHref}-recent`} className="focus-ring inline-flex items-center justify-center gap-2 rounded-md border border-clinical-line px-4 py-2.5 text-sm font-semibold text-navy-800 hover:bg-navy-50">Recent Saves</Link>
          <Link href={`${libraryHref}-favorites`} className="focus-ring inline-flex items-center justify-center gap-2 rounded-md border border-clinical-line px-4 py-2.5 text-sm font-semibold text-navy-800 hover:bg-navy-50"><Star className="h-4 w-4" />Favorites</Link>
          <Link href={`${libraryHref}-search`} className="focus-ring inline-flex items-center justify-center gap-2 rounded-md border border-clinical-line px-4 py-2.5 text-sm font-semibold text-navy-800 hover:bg-navy-50"><Search className="h-4 w-4" />Search Library</Link>
        </div>

        <div className="mt-6">
          <h3 className="text-sm font-black uppercase tracking-wide text-navy-800">Recent items</h3>
          <div className="mt-3 overflow-x-auto">
            <div className="min-w-[720px] divide-y divide-clinical-line rounded-md border border-clinical-line">
              {recent.map((item) => (
                <div key={item.id} className="grid grid-cols-[1fr_0.45fr_0.35fr_auto] items-center gap-4 p-3">
                  <div className="min-w-0"><p className="truncate text-sm font-bold text-navy-900">{item.title}</p><p className="mt-1 text-xs text-clinical-ink/55">{item.category}</p></div>
                  <span className="text-sm font-medium text-clinical-ink/70">{item.type}</span>
                  <span className="text-sm text-clinical-ink/60">{new Date(item.created_at).toLocaleDateString()}</span>
                  <div className="flex gap-1">
                    <Link href={libraryHref} className="focus-ring rounded-md border border-clinical-line px-2.5 py-2 text-xs font-bold text-navy-800">Open</Link>
                    <button type="button" aria-label={`Download ${item.title} PDF`} className="focus-ring rounded-md border border-clinical-line p-2 text-purple-700" onClick={() => exportPdf(item.title, item.content)}><FileDown className="h-4 w-4" /></button>
                    <button type="button" aria-label={`Download ${item.title} Word document`} className="focus-ring rounded-md border border-clinical-line p-2 text-purple-700" onClick={() => exportWord(item.title, item.content)}><Download className="h-4 w-4" /></button>
                  </div>
                </div>
              ))}
              {!recent.length ? <div className="p-8 text-center"><FolderOpen className="mx-auto h-8 w-8 text-purple-400" /><p className="mt-3 text-lg font-black text-navy-900">Your Library is Empty</p><p className="mx-auto mt-2 max-w-xl text-sm leading-6 text-clinical-ink/60">Save resources, handouts, assessments, worksheets, toolkits, and AI-generated documents here.</p><Link href="/toolkit-library" className="focus-ring mt-5 inline-flex items-center justify-center rounded-lg bg-gradient-to-r from-purple-700 to-indigo-700 px-4 py-3 text-sm font-bold text-white">Browse Resources</Link></div> : null}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function Metric({ label, value, icon }: { label: string; value: number; icon?: React.ReactNode }) {
  return <div className="rounded-md border border-clinical-line bg-clinical-gray p-4"><p className="flex items-center gap-2 text-2xl font-black text-navy-900">{icon}{value}</p><p className="mt-1 text-xs font-bold uppercase tracking-wide text-clinical-ink/55">{label}</p></div>;
}
