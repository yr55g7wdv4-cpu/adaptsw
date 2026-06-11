"use client";

import Link from "next/link";
import { Lightbulb } from "lucide-react";
import { SaveToLibraryButton } from "@/components/save-to-library-button";

export function SuggestedResource() {
  const content = "Executive Function Toolkit: printable strategies, accommodations, and intervention tools for planning, organization, attention, and task completion.";
  return <section className="rounded-lg border border-amber-200 bg-gradient-to-r from-amber-50 to-white p-6 shadow-soft"><div className="flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between"><div className="flex items-start gap-4"><span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-amber-100 text-amber-800"><Lightbulb className="h-5 w-5" /></span><div><p className="text-xs font-black uppercase tracking-wide text-amber-800">Today's Suggested Resource</p><h2 className="mt-1 text-lg font-black text-navy-900">Student with ADHD or executive functioning needs?</h2><p className="mt-2 text-sm text-clinical-ink/65">Recommended: <span className="font-black text-navy-900">Executive Function Toolkit</span></p></div></div><div className="flex flex-col gap-2 sm:flex-row"><Link href="/toolkit-library?topic=Executive%20Functioning" className="focus-ring inline-flex items-center justify-center rounded-lg bg-gradient-to-r from-purple-700 to-indigo-700 px-4 py-3 text-sm font-bold text-white">Open Toolkit</Link><SaveToLibraryButton className="bg-white" resource={{ title: "Executive Function Toolkit", type: "Toolkit", category: "Saved Packets", tags: ["ADHD", "Executive Functioning"], content, fileUrl: "/toolkit-library?topic=Executive%20Functioning", sourceTool: "Today's Suggested Resource" }} /></div></div></section>;
}
