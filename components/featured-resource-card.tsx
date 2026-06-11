"use client";

import { Download, Layers3 } from "lucide-react";
import { exportPdf } from "@/lib/exporters";

const content = `Executive Function Toolkit

Planning and Organization
- Break multi-step work into visible, sequenced actions.
- Use a single assignment tracker and a consistent materials routine.

Attention and Task Completion
- Clarify the first action before independent work begins.
- Use brief check-ins, visual time supports, and planned movement or regulation breaks.

Accommodations
- Provide written and verbal directions.
- Offer structured choices and reduced-distraction work locations when appropriate.
- Review effectiveness using observable completion, independence, and prompt data.

Professional support only. Adapt strategies to developmental level, setting, policy, and individual need.`;

export function FeaturedResourceCard() {
  return <article className="flex flex-col overflow-hidden rounded-lg border border-indigo-200 bg-gradient-to-br from-indigo-50 to-purple-50 p-6 shadow-soft"><div className="flex items-start justify-between gap-4"><span className="flex h-12 w-12 items-center justify-center rounded-lg bg-white text-indigo-700 shadow-sm"><Layers3 className="h-6 w-6" /></span><span className="rounded-lg border border-indigo-200 bg-white px-3 py-1 text-xs font-black uppercase tracking-wide text-indigo-700">Featured Resource</span></div><h2 className="mt-6 text-xl font-black text-navy-900">Executive Function Toolkit</h2><p className="mt-3 flex-1 text-sm leading-6 text-clinical-ink/70">Printable strategies, accommodations, and intervention tools for planning, organization, attention, and task completion.</p><button type="button" className="focus-ring mt-6 inline-flex w-full items-center justify-center gap-2 rounded-lg bg-gradient-to-r from-purple-700 to-indigo-700 px-4 py-3 text-sm font-bold text-white shadow-sm transition hover:shadow-md" onClick={() => exportPdf("Executive Function Toolkit", content)}><Download className="h-4 w-4" />Download PDF</button></article>;
}
