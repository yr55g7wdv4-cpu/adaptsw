"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { BookOpen, Brain, BriefcaseMedical, ChevronDown, CreditCard, FileText, FolderOpen, GitMerge, GraduationCap, HeartHandshake, Home, LogOut, Menu, PanelLeftClose, Settings, Sparkles, WandSparkles, type LucideIcon } from "lucide-react";
import { useState } from "react";
import { cn } from "@/lib/utils";
import { createClient } from "@/lib/supabase/client";
import { AppTopbar } from "@/components/app-topbar";
import { AppFooter } from "@/components/app-footer";

type NavItem = { href: string; label: string; icon?: LucideIcon };
type NavGroup = { label?: string; items: NavItem[] };
type NavSection = { label: string; icon: LucideIcon; groups: NavGroup[] };

const dashboardItem: NavItem = { href: "/dashboard", label: "Dashboard", icon: Home };
const flagshipItem: NavItem = { href: "/professional-development-center#ask-pd-coach", label: "Ask PD Coach 3.0", icon: Sparkles };
const copilotItem: NavItem = { href: "/adaptsw-copilot", label: "AdaptSW Copilot", icon: WandSparkles };
const libraryItem: NavItem = { href: "/my-library", label: "My Library", icon: FolderOpen };

const sections: NavSection[] = [
  {
    label: "Document Center", icon: FileText, groups: [
      { items: [item("/ai-document-builder", "AI Document Builder"), item("/documents", "Clinical Documents"), item("/documents", "School Documents"), item("/documents", "Templates"), item("/my-library", "Downloads")] }
    ]
  },
  {
    label: "School Toolkit", icon: Brain, groups: [
      { label: "Evaluation & Eligibility", items: [item("/school-toolkit", "Referral Review"), item("/eligibility-guide", "Eligibility Guide"), item("/social-history", "Social History"), item("/evaluation-summary", "Evaluation Summary"), item("/present-levels-builder", "Present Levels")] },
      { label: "School-Clinical Coordination", items: [{ href: "/school-clinical-connector", label: "School-Clinical Connector", icon: GitMerge }] },
      { label: "IEP Development", items: [item("/iep-goals", "IEP Goals"), item("/goal-bank", "Goal Bank"), item("/accommodation-bank", "Accommodation Bank"), item("/progress-monitoring", "Progress Monitoring")] },
      { label: "Behavior", items: [item("/fba", "FBA Builder"), item("/bip", "BIP Builder"), item("/social-stories", "Social Stories")] },
      { label: "Meetings", items: [item("/meeting-prep", "Meeting Prep"), item("/cst-thinking-assistant", "CST Thinking"), item("/documents", "Parent Communication Templates")] }
    ]
  },
  {
    label: "Clinical Toolkit", icon: BriefcaseMedical, groups: [
      { label: "Assessment", items: [item("/clinical-assessment-center", "Assessment Center"), item("/diagnostic-reference-center", "DSM-5-TR Reference"), item("/clinical-assessment-center", "Clinical Assessment Library"), item("/clinical-assessment-center?tool=phq-9", "PHQ-9"), item("/clinical-assessment-center?tool=gad-7", "GAD-7"), item("/clinical-assessment-center?tool=vanderbilt", "Vanderbilt"), item("/clinical-assessment-center?tool=psc-17", "PSC-17"), item("/clinical-assessment-center?tool=scared", "SCARED"), item("/clinical-assessment-center?tool=cssrs", "Columbia Suicide Severity Rating Scale"), item("/clinical-assessment-center?tool=asrs", "ASRS")] },
      { label: "Treatment", items: [item("/intervention-recommender", "Intervention Recommender"), item("/intervention-engine", "Intervention Engine"), item("/session-planner", "Session Planner"), item("/documents", "Treatment Planning")] },
      { label: "Documentation", items: [item("/soap-note", "SOAP Notes"), item("/documents", "Progress Notes"), item("/documents", "Intake Forms"), item("/documents", "Treatment Plans"), item("/documents", "Discharge Summaries")] },
      { label: "Crisis", items: [item("/crisis-toolkit", "Crisis Toolkit"), item("/documents", "Safety Planning"), item("/clinical-assessment-center", "Suicide Risk Tools"), item("/documents", "Threat Assessment")] }
    ]
  },
  {
    label: "Resource Center", icon: BookOpen, groups: [
      { items: [item("/resources", "Resource Center Home")] },
      { label: "Handouts", items: [item("/parent-handouts", "Parent Handouts"), item("/teacher-toolkit", "Teacher Handouts"), item("/toolkit-library?type=worksheets", "Student Worksheets")] },
      { label: "Curriculum", items: [item("/group-curriculum", "Group Curriculum"), item("/group-curriculum", "SEL Lessons"), item("/social-stories", "Social Skills Activities")] },
      { label: "Community", items: [item("/community-resources", "Community Resources"), item("/state-resources", "State Resource Center")] },
      { label: "Downloads", items: [item("/toolkit-library", "Resource Library")] }
    ]
  },
  {
    label: "Professional Development", icon: GraduationCap, groups: [
      { label: "Learning", items: [item("/professional-development-center", "Professional Development Center"), item("/social-work-knowledge-center", "Knowledge Center")] },
      { label: "Certification", items: [item("/professional-development-center", "Practice Questions"), item("/professional-development-center", "Certification Prep"), item("/professional-development-center", "Learning History"), item("/professional-development-center#my-pd-coach-library", "Saved Learning Sessions")] }
    ]
  }
];

export function AppShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [expanded, setExpanded] = useState<Record<string, boolean>>(() => Object.fromEntries(sections.map((section) => [section.label, section.groups.some((group) => group.items.some((nav) => isActive(pathname, nav.href)))])));

  async function signOut() { const supabase = createClient(); await supabase.auth.signOut(); window.location.href = "/login"; }

  return <div className="min-h-screen bg-clinical-gray">
    <header className="sticky top-0 z-30 flex h-16 items-center justify-between border-b border-clinical-line bg-white/95 px-4 backdrop-blur lg:hidden"><Link href="/dashboard" className="text-xl font-black text-navy-900">AdaptSW</Link><button type="button" aria-label="Open navigation" className="focus-ring rounded-md border border-clinical-line p-2 text-navy-800" onClick={() => setMobileOpen(true)}><Menu className="h-5 w-5" /></button></header>
    <aside className={cn("fixed inset-y-0 left-0 z-40 flex w-80 transform flex-col border-r border-clinical-line bg-white transition-transform lg:translate-x-0", mobileOpen ? "translate-x-0" : "-translate-x-full")}>
      <div className="flex min-h-28 items-center justify-between border-b border-clinical-line px-5 py-4"><Link href="/dashboard" className="flex min-w-0 items-center gap-3"><span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-navy-900 text-white"><HeartHandshake className="h-5 w-5" /></span><span className="min-w-0"><span className="block text-xl font-black text-navy-900">AdaptSW 2.0</span><span className="mt-1 block max-w-52 text-[10px] font-bold leading-4 text-clinical-ink/55">Assessment • Intervention • Documentation • Professional Growth</span></span></Link><button type="button" aria-label="Close navigation" className="focus-ring rounded-md p-2 lg:hidden" onClick={() => setMobileOpen(false)}><PanelLeftClose className="h-5 w-5" /></button></div>
      <nav className="flex-1 overflow-y-auto p-3">
        <NavLink item={dashboardItem} pathname={pathname} onNavigate={() => setMobileOpen(false)} />
        <NavLink item={flagshipItem} pathname={pathname} onNavigate={() => setMobileOpen(false)} featured />
        <NavLink item={copilotItem} pathname={pathname} onNavigate={() => setMobileOpen(false)} featured />
        <p className="px-4 pb-2 text-[10px] font-bold uppercase tracking-wide text-purple-700">Powered by Evidence-Based Social Work Practice</p>
        <NavLink item={libraryItem} pathname={pathname} onNavigate={() => setMobileOpen(false)} />
        <div className="my-3 border-t border-clinical-line" />
        {sections.map((section) => { const Icon=section.icon; const active=section.groups.some((group)=>group.items.some((nav)=>isActive(pathname,nav.href))); const open=expanded[section.label] ?? active; return <div key={section.label} className="mb-1"><button type="button" className={cn("focus-ring flex w-full items-center justify-between rounded-md px-4 py-3 text-sm font-bold",active?"bg-navy-50 text-navy-900":"text-clinical-ink hover:bg-navy-50")} onClick={()=>setExpanded((current)=>({...current,[section.label]:!open}))}><span className="flex items-center gap-3"><Icon className="h-4 w-4" />{section.label}</span><ChevronDown className={cn("h-4 w-4 transition-transform",open&&"rotate-180")} /></button>{open?<div className="ml-4 border-l border-clinical-line py-2 pl-3">{section.groups.map((group,index)=><div key={`${section.label}-${group.label??index}`} className="mb-3 last:mb-0">{group.label?<p className="px-3 pb-1 text-[10px] font-black uppercase tracking-wide text-clinical-ink/45">{group.label}</p>:null}{group.items.map((nav)=><NavLink key={`${group.label}-${nav.label}-${nav.href}`} item={nav} pathname={pathname} onNavigate={()=>setMobileOpen(false)} nested />)}</div>)}</div>:null}</div>; })}
      </nav>
      <div className="border-t border-clinical-line p-3"><NavLink item={{href:"/pricing",label:"Pricing",icon:CreditCard}} pathname={pathname} onNavigate={()=>setMobileOpen(false)} /><NavLink item={{href:"/billing",label:"Billing/Upgrade",icon:CreditCard}} pathname={pathname} onNavigate={()=>setMobileOpen(false)} /><NavLink item={{href:"/settings",label:"Settings",icon:Settings}} pathname={pathname} onNavigate={()=>setMobileOpen(false)} /><button type="button" className="focus-ring flex w-full items-center gap-3 rounded-md px-4 py-3 text-sm font-medium text-clinical-ink hover:bg-navy-50" onClick={signOut}><LogOut className="h-4 w-4" />Sign out</button></div>
    </aside>
    {mobileOpen?<button aria-label="Close navigation overlay" className="fixed inset-0 z-30 bg-navy-900/35 lg:hidden" onClick={()=>setMobileOpen(false)} />:null}
    <main className="px-4 py-6 sm:px-6 lg:ml-80 lg:px-8 lg:py-8"><div className="mx-auto max-w-7xl"><AppTopbar /><div className="mb-6 rounded-lg border border-amber-200 bg-amber-50 p-4 text-sm font-medium leading-6 text-amber-950">No Client Records. No EHR. No PHI Storage. No PII Collection. Do not enter names, dates of birth, student IDs, addresses, phone numbers, email addresses, or other identifying information about students, clients, or families.<span className="mt-1 block font-normal">For emergencies, suicide risk, abuse or neglect, or imminent danger, follow agency or school policy and contact appropriate emergency or crisis services. Resource directories may display public agency contact information.</span></div>{children}<AppFooter /></div></main>
  </div>;
}

function NavLink({item,pathname,onNavigate,nested=false,featured=false}:{item:NavItem;pathname:string;onNavigate:()=>void;nested?:boolean;featured?:boolean}) { const Icon=item.icon; const active=isActive(pathname,item.href); return <Link href={item.href} onClick={onNavigate} className={cn("focus-ring flex items-center gap-3 rounded-md text-sm transition",nested?"px-3 py-2":"px-4 py-3",featured?"my-1 bg-purple-700 font-bold text-white hover:bg-purple-800":active?"bg-purple-50 font-semibold text-purple-800":"font-medium text-clinical-ink hover:bg-navy-50 hover:text-navy-900")}>{Icon?<Icon className="h-4 w-4" />:null}{item.label}</Link>; }
function isActive(pathname:string,href:string) { const path=href.split(/[?#]/)[0]; return pathname===path||pathname.startsWith(`${path}/`); }
function item(href:string,label:string):NavItem { return {href,label}; }
