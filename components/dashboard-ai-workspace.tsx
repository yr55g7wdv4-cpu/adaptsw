"use client";

import Link from "next/link";
import { ArrowRight, Sparkles, Target, WandSparkles } from "lucide-react";
import { useState } from "react";

const tools = [
  { id: "coach", label: "Ask PD Coach", title: "Ask PD Coach 3.0", href: "/professional-development-center#ask-pd-coach", badge: "FLAGSHIP AI", icon: Sparkles, description: "Evidence-based school, clinical, CST, behavioral-support, assessment, and meeting-preparation guidance.", cta: "Ask PD Coach" },
  { id: "copilot", label: "AdaptSW Copilot", title: "AdaptSW Copilot", href: "/adaptsw-copilot", badge: "POPULAR", icon: WandSparkles, description: "Turn one de-identified need into coordinated assessment, intervention, accommodation, documentation, and next-step guidance.", cta: "Open Copilot" },
  { id: "recommend", label: "What Should I Use?", title: "What Should I Use?", href: "/what-should-i-use", badge: "NEW", icon: Sparkles, description: "Describe a student, client, behavior, concern, or service need and get matched assessments, interventions, accommodations, goals, parent supports, documentation language, and monitoring tools.", cta: "Start Recommendation" },
  { id: "intervention", label: "Intervention Engine", title: "Intervention Engine", href: "/intervention-engine", badge: "UPDATED", icon: Target, description: "Build structured, evidence-informed intervention recommendations with school, caregiver, session, follow-up, and progress-monitoring strategies.", cta: "Find Interventions" }
] as const;

export function DashboardAiWorkspace() {
  const [activeId, setActiveId] = useState<(typeof tools)[number]["id"]>("coach");
  const active = tools.find((tool) => tool.id === activeId) ?? tools[0];
  const Icon = active.icon;
  return <section>
    <div className="mb-4"><h2 className="text-xl font-black text-navy-900">Your AI Workspace</h2><p className="mt-1 text-sm text-clinical-ink/60">Switch between AdaptSW's core evidence-informed assistants.</p></div>
    <div className="overflow-hidden rounded-lg border border-purple-200 bg-white shadow-soft">
      <div className="flex gap-1 overflow-x-auto border-b border-clinical-line bg-clinical-gray p-2">{tools.map((tool) => <button key={tool.id} type="button" onClick={() => setActiveId(tool.id)} className={`focus-ring whitespace-nowrap rounded-lg px-4 py-2.5 text-sm font-bold transition ${active.id === tool.id ? "bg-white text-purple-800 shadow-sm" : "text-clinical-ink/60 hover:bg-white/70 hover:text-navy-900"}`}>{tool.label}</button>)}</div>
      <div className="grid gap-6 bg-gradient-to-br from-white via-white to-purple-50 p-6 sm:p-8 lg:grid-cols-[auto_1fr_auto] lg:items-center">
        <span className="flex h-14 w-14 items-center justify-center rounded-lg bg-gradient-to-br from-purple-700 to-indigo-700 text-white shadow-md"><Icon className="h-7 w-7" /></span>
        <div><span className="rounded-full bg-purple-100 px-3 py-1 text-[10px] font-black tracking-wide text-purple-800">{active.badge}</span><h3 className="mt-3 text-2xl font-black text-navy-900">{active.title}</h3><p className="mt-2 max-w-3xl text-sm leading-6 text-clinical-ink/65">{active.description}</p></div>
        <Link href={active.href} className="focus-ring inline-flex items-center justify-center gap-2 rounded-lg bg-gradient-to-r from-purple-700 to-indigo-700 px-5 py-3 text-sm font-bold text-white shadow-sm transition hover:-translate-y-0.5 hover:shadow-lg">{active.cta}<ArrowRight className="h-4 w-4" /></Link>
      </div>
    </div>
  </section>;
}
