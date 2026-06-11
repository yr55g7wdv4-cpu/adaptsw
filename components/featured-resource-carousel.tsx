"use client";

import Link from "next/link";
import { ChevronLeft, ChevronRight, Download, Layers3 } from "lucide-react";
import { useState } from "react";
import { SaveToLibraryButton } from "@/components/save-to-library-button";
import { exportPdf } from "@/lib/exporters";

const resources = [
  ["Executive Function Toolkit", "Planning, organization, attention, working memory, and task-completion supports.", "Executive Functioning"],
  ["ADHD Toolkit", "Classroom strategies, caregiver supports, visual routines, regulation, and progress monitoring.", "ADHD"],
  ["Autism Toolkit", "Communication, sensory, transition, regulation, and participation supports across settings.", "Autism"],
  ["Behavior Toolkit", "Prevention, replacement skills, reinforcement, response planning, and data collection.", "Behavior"],
  ["Attendance Toolkit", "Barrier identification, re-entry planning, family partnership, motivation, and monitoring.", "Attendance"]
] as const;

export function FeaturedResourceCarousel() {
  const [index, setIndex] = useState(0);
  const [title, description, topic] = resources[index];
  const content = `${title}\n\n${description}\n\nSuggested use\n- Select strategies that match developmental level, setting, strengths, barriers, and current supports.\n- Define who will implement each strategy and how progress will be measured.\n- Review response data and implementation fidelity before changing intensity.\n\nProfessional support only. Follow local policy and professional judgment.`;
  return <article className="flex min-h-[330px] flex-col overflow-hidden rounded-lg border border-indigo-200 bg-gradient-to-br from-indigo-50 to-purple-50 p-6 shadow-soft">
    <div className="flex items-start justify-between gap-4"><span className="flex h-12 w-12 items-center justify-center rounded-lg bg-white text-indigo-700 shadow-sm"><Layers3 className="h-6 w-6" /></span><div className="flex gap-2"><button type="button" aria-label="Previous featured resource" className="focus-ring rounded-lg border border-indigo-200 bg-white p-2 text-indigo-700" onClick={() => setIndex((index - 1 + resources.length) % resources.length)}><ChevronLeft className="h-4 w-4" /></button><button type="button" aria-label="Next featured resource" className="focus-ring rounded-lg border border-indigo-200 bg-white p-2 text-indigo-700" onClick={() => setIndex((index + 1) % resources.length)}><ChevronRight className="h-4 w-4" /></button></div></div>
    <p className="mt-6 text-xs font-black uppercase tracking-wide text-indigo-700">Featured Resource {index + 1} of {resources.length}</p><h2 className="mt-2 text-xl font-black text-navy-900">{title}</h2><p className="mt-3 flex-1 text-sm leading-6 text-clinical-ink/70">{description}</p>
    <div className="mt-6 grid gap-2 sm:grid-cols-3"><SaveToLibraryButton className="w-full bg-white" resource={{ title, type: "Toolkit", category: "Saved Packets", tags: [topic, "Featured Resource"], content, fileUrl: "/toolkit-library", sourceTool: "Dashboard Featured Resources" }} /><button type="button" className="focus-ring inline-flex items-center justify-center gap-2 rounded-lg bg-gradient-to-r from-purple-700 to-indigo-700 px-3 py-2 text-sm font-bold text-white" onClick={() => exportPdf(title, content)}><Download className="h-4 w-4" />Download PDF</button><Link href={`/toolkit-library?topic=${encodeURIComponent(topic)}`} className="focus-ring inline-flex items-center justify-center rounded-lg border border-indigo-200 bg-white px-3 py-2 text-sm font-bold text-indigo-800">View Toolkit</Link></div>
    <div className="mt-5 flex justify-center gap-2">{resources.map((resource, itemIndex) => <button key={resource[0]} type="button" aria-label={`Show ${resource[0]}`} onClick={() => setIndex(itemIndex)} className={`h-2 rounded-full transition-all ${index === itemIndex ? "w-8 bg-purple-700" : "w-2 bg-purple-200"}`} />)}</div>
  </article>;
}
