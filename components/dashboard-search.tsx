"use client";

import Link from "next/link";
import { Search } from "lucide-react";
import { useState } from "react";

const tools = [
  ["SOAP Note", "/soap-note"], ["Session Planner", "/session-planner"], ["Intervention Finder", "/intervention-recommender"],
  ["Goal Generator", "/iep-goals"], ["Goal Bank", "/goal-bank"], ["Ask PD Coach 3.0", "/professional-development-center#ask-pd-coach"],
  ["AdaptSW Copilot", "/adaptsw-copilot"], ["Toolkit Library", "/toolkit-library"], ["Clinical Assessment Center", "/clinical-assessment-center"],
  ["Social History", "/social-history"], ["FBA Builder", "/fba"], ["BIP Builder", "/bip"]
] as const;

export function DashboardSearch({ compact = false }: { compact?: boolean }) {
  const [query, setQuery] = useState("");
  const matches = query.trim() ? tools.filter(([label]) => label.toLowerCase().includes(query.toLowerCase())).slice(0, 6) : [];
  return <div className={`relative ${compact ? "w-full max-w-2xl" : "mt-6 max-w-4xl"}`}><Search className={`pointer-events-none absolute left-4 h-5 w-5 text-clinical-ink/40 ${compact ? "top-2.5" : "top-3.5"}`} /><input value={query} onChange={(event) => setQuery(event.target.value)} className={`focus-ring w-full rounded-lg border border-clinical-line bg-clinical-gray pl-12 pr-4 text-sm shadow-inner placeholder:text-clinical-ink/45 ${compact ? "py-2.5" : "py-3"}`} placeholder="Search tools, interventions, goals, resources..." aria-label="Search AdaptSW tools" />{matches.length ? <div className="absolute z-50 mt-2 w-full overflow-hidden rounded-lg border border-clinical-line bg-white p-2 shadow-xl">{matches.map(([label, href]) => <Link key={label} href={href} className="focus-ring flex items-center justify-between rounded-lg px-3 py-3 text-sm font-semibold text-navy-900 hover:bg-purple-50">{label}<span className="text-xs font-bold text-purple-700">Open</span></Link>)}</div> : null}</div>;
}
