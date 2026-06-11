"use client";

import Link from "next/link";
import { ArrowRight, RefreshCcw } from "lucide-react";
import { clearWorkflowMemory, readWorkflowMemory } from "@/lib/workflow-memory";
import { useState } from "react";

const actions = [
  ["/present-levels-builder", "Generate Present Levels"], ["/evaluation-summary", "Generate Evaluation Summary"],
  ["/iep-goals", "Generate Goals"], ["/accommodation-bank", "Generate Accommodations"],
  ["/fba", "Generate FBA"], ["/bip", "Generate BIP"], ["/session-planner", "Generate Session Plan"],
  ["/ai-document-builder", "Open Document Builder"]
] as const;

export function WorkflowNextActions({ source }: { source: string }) {
  const [memory, setMemory] = useState(() => readWorkflowMemory());
  if (!memory) return null;
  return <section className="rounded-md border border-purple-200 bg-purple-50 p-5">
    <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between"><div><p className="text-xs font-black uppercase tracking-wide text-purple-700">Workflow memory</p><h3 className="mt-1 text-lg font-black text-navy-900">Continue without re-entering context</h3><p className="mt-1 text-sm text-clinical-ink/65">Using de-identified context from {memory.source || source}. Review every field before generating the next document.</p></div><button type="button" className="focus-ring inline-flex items-center gap-2 rounded-md border border-purple-200 bg-white px-3 py-2 text-sm font-semibold text-purple-800" onClick={() => { clearWorkflowMemory(); setMemory(null); }}><RefreshCcw className="h-4 w-4" />Clear context</button></div>
    <div className="mt-4 grid gap-2 sm:grid-cols-2 xl:grid-cols-4">{actions.map(([href, label]) => <Link key={label} href={`${href}?workflow=continue`} className="focus-ring flex items-center justify-between rounded-md border border-purple-100 bg-white px-3 py-3 text-sm font-bold text-navy-900 hover:bg-purple-100">{label}<ArrowRight className="h-4 w-4 text-purple-700" /></Link>)}</div>
  </section>;
}
