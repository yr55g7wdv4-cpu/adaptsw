import Link from "next/link";
import { ArrowRight, Award, BookOpen, Brain, CalendarDays, ClipboardCheck, Clock3, FileText, GraduationCap, Sparkles, Star, Target, type LucideIcon } from "lucide-react";
import { DashboardAiWorkspace } from "@/components/dashboard-ai-workspace";
import { DashboardMetrics } from "@/components/dashboard-metrics";
import { FeaturedResourceCarousel } from "@/components/featured-resource-carousel";
import { SavedLibraryWidget } from "@/components/saved-library-widget";
import { SuggestedResource } from "@/components/suggested-resource";

type ToolLink = { href: string; title: string; description: string; icon: LucideIcon; badge?: string; featured?: boolean };
type Favorite = { href: string; label: string; icon: LucideIcon; badge?: string };

const quickActions: ToolLink[] = [
  { href: "/soap-note", title: "New SOAP Note", description: "Draft a de-identified clinical note.", icon: FileText },
  { href: "/session-planner", title: "Session Planner", description: "Build a focused, practical session.", icon: CalendarDays },
  { href: "/intervention-recommender", title: "Intervention Finder", description: "Match needs with evidence-informed supports.", icon: Target },
  { href: "/iep-goals", title: "Goal Generator", description: "Create measurable school-based goals.", icon: ClipboardCheck },
  { href: "/what-should-i-use", title: "What Should I Use?", description: "Get coordinated recommendations for a de-identified need.", icon: Sparkles, badge: "NEW" },
  { href: "/professional-development-center#ask-pd-coach", title: "Ask PD Coach", description: "Get professional guidance and next steps.", icon: Sparkles, featured: true, badge: "FLAGSHIP AI" }
];

const recentActivity: Array<{ title: string; type: string; href: string; icon: LucideIcon; badge?: string }> = [
  { title: "ADHD Session Planner", type: "Session plan", href: "/session-planner", icon: CalendarDays },
  { title: "Social History", type: "School document", href: "/social-history", icon: FileText },
  { title: "Anxiety Intervention Packet", type: "Intervention resource", href: "/intervention-recommender", icon: Target },
  { title: "Goal Bank", type: "School toolkit", href: "/goal-bank", icon: ClipboardCheck, badge: "POPULAR" }
];

const favoriteTools: Favorite[] = [
  { href: "/clinical-assessment-center", label: "Clinical Assessment Center", icon: ClipboardCheck, badge: "NEW" },
  { href: "/ai-document-builder", label: "AI Document Builder", icon: Sparkles },
  { href: "/meeting-prep", label: "Meeting Prep", icon: CalendarDays },
  { href: "/toolkit-library", label: "Resource Library", icon: BookOpen },
  { href: "/progress-monitoring", label: "Progress Monitoring", icon: Brain },
  { href: "/state-resources", label: "State Resource Center", icon: Target, badge: "UPDATED" }
];

export default function DashboardPage() {
  return <div className="space-y-10 pb-8">
    <section className="rounded-lg border border-clinical-line bg-white p-6 shadow-soft sm:p-8"><div className="flex flex-col gap-6 xl:flex-row xl:items-end xl:justify-between"><div><p className="text-xs font-black uppercase tracking-wide text-purple-700">Professional workspace</p><h1 className="mt-2 text-3xl font-black text-navy-900 sm:text-4xl">Welcome to AdaptSW</h1><p className="mt-3 text-base font-semibold text-clinical-ink/75 sm:text-lg">The evidence-based operating system for social workers.</p><p className="mt-3 max-w-3xl text-sm leading-6 text-clinical-ink/60">Move from assessment to intervention, documentation, resources, and professional growth in one secure, de-identified workspace.</p></div><span className="w-fit rounded-lg border border-purple-100 bg-purple-50 px-4 py-2 text-xs font-bold text-purple-800">No Client Records. No EHR. No PHI Storage. No PII Collection.</span></div></section>

    <section><SectionHeading title="Quick Actions" description="Start your most common workflows." /><div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6">{quickActions.map((action) => <QuickAction key={action.title} {...action} />)}</div></section>

    <DashboardMetrics />
    <DashboardAiWorkspace />
    <SuggestedResource />

    <section className="grid gap-6 xl:grid-cols-[1.15fr_0.85fr]">
      <div className="rounded-lg border border-clinical-line bg-white p-6 shadow-soft"><div className="flex items-center justify-between gap-4"><div><h2 className="text-lg font-black text-navy-900">Recent Activity</h2><p className="mt-1 text-sm text-clinical-ink/60">Resume a recent professional workflow.</p></div><Link href="/my-library" className="text-sm font-bold text-purple-700">View library</Link></div><div className="mt-5 divide-y divide-clinical-line">{recentActivity.map((activity) => <Activity key={activity.title} {...activity} />)}</div></div>
      <FeaturedResourceCarousel />
    </section>

    <SavedLibraryWidget />

    <section className="rounded-lg border border-clinical-line bg-white p-6 shadow-soft"><div className="flex items-center justify-between gap-4"><div><h2 className="text-lg font-black text-navy-900">Favorite Tools</h2><p className="mt-1 text-sm text-clinical-ink/60">Fast access to high-use workflows.</p></div><Star className="h-5 w-5 fill-amber-400 text-amber-500" /></div><div className="mt-5 grid gap-3 sm:grid-cols-2 xl:grid-cols-3">{favoriteTools.map((tool) => <FavoriteTool key={tool.label} {...tool} />)}</div></section>

    <section className="grid gap-6 lg:grid-cols-[1fr_0.75fr]">
      <div className="rounded-lg border border-clinical-line bg-white p-6 shadow-soft"><div className="flex items-center gap-3"><span className="flex h-11 w-11 items-center justify-center rounded-lg bg-purple-50 text-purple-700"><GraduationCap className="h-5 w-5" /></span><div><h2 className="text-lg font-black text-navy-900">Professional Growth</h2><p className="text-sm text-clinical-ink/60">Keep your learning, credentials, and professional development moving.</p></div></div><div className="mt-5 grid gap-3 sm:grid-cols-3"><Progress label="Courses Completed" value="4" icon={GraduationCap} /><Progress label="Certificates Earned" value="2" icon={Award} /><Progress label="Hours Completed" value="11.5" icon={Clock3} /></div><Link href="/professional-development-center" className="focus-ring mt-5 inline-flex items-center gap-2 rounded-lg bg-gradient-to-r from-purple-700 to-indigo-700 px-4 py-3 text-sm font-semibold text-white shadow-sm transition hover:-translate-y-0.5 hover:shadow-md">Continue Learning<ArrowRight className="h-4 w-4" /></Link></div>
      <div className="rounded-lg border border-purple-200 bg-purple-50 p-6 shadow-soft"><Sparkles className="h-5 w-5 text-purple-700" /><h2 className="mt-4 text-lg font-black text-navy-900">Powered by Evidence-Based Social Work Practice</h2><p className="mt-2 text-sm leading-6 text-purple-950">AdaptSW organizes professional judgment, strengths, context, assessment data, interventions, and progress monitoring without replacing supervision or approved records.</p></div>
    </section>
  </div>;
}

function QuickAction(action: ToolLink) { const Icon = action.icon; return <Link href={action.href} className={`focus-ring group relative flex min-h-40 flex-col rounded-lg border p-5 shadow-soft transition duration-200 hover:-translate-y-0.5 hover:shadow-lg ${action.featured ? "border-purple-500 bg-gradient-to-br from-purple-700 to-indigo-700 text-white" : "border-clinical-line bg-white hover:border-purple-200"}`}>{action.badge ? <Badge inverse={action.featured}>{action.badge}</Badge> : null}<span className={`flex h-10 w-10 items-center justify-center rounded-lg ${action.featured ? "bg-white/15" : "bg-purple-50 text-purple-700"}`}><Icon className="h-5 w-5" /></span><h2 className={`mt-5 text-sm font-black ${action.featured ? "text-white" : "text-navy-900"}`}>{action.title}</h2><p className={`mt-2 flex-1 text-xs leading-5 ${action.featured ? "text-purple-50" : "text-clinical-ink/60"}`}>{action.description}</p><ArrowRight className="mt-3 h-4 w-4 transition-transform group-hover:translate-x-1" /></Link>; }
function Activity({ title, type, href, icon: Icon, badge }: { title: string; type: string; href: string; icon: LucideIcon; badge?: string }) { return <Link href={href} className="focus-ring group flex items-center justify-between gap-4 py-4"><span className="flex min-w-0 items-center gap-3"><span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-clinical-gray text-purple-700 group-hover:bg-purple-50"><Icon className="h-4 w-4" /></span><span className="min-w-0"><span className="flex items-center gap-2"><span className="truncate text-sm font-bold text-navy-900">{title}</span>{badge ? <span className="rounded-full bg-amber-100 px-2 py-0.5 text-[9px] font-black text-amber-800">{badge}</span> : null}</span><span className="mt-1 block text-xs text-clinical-ink/50">{type}</span></span></span><ArrowRight className="h-4 w-4 shrink-0 text-clinical-ink/35 transition-transform group-hover:translate-x-1 group-hover:text-purple-700" /></Link>; }
function FavoriteTool({ href, label, icon: Icon, badge }: Favorite) { return <Link href={href} className="focus-ring group flex items-center justify-between rounded-lg border border-clinical-line bg-clinical-gray p-4 text-sm font-bold text-navy-900 transition hover:border-purple-200 hover:bg-purple-50"><span className="flex items-center gap-3"><Icon className="h-4 w-4 text-purple-700" />{label}{badge ? <span className="rounded-full bg-purple-100 px-2 py-0.5 text-[9px] font-black text-purple-800">{badge}</span> : null}</span><ArrowRight className="h-4 w-4 text-clinical-ink/40 transition-transform group-hover:translate-x-1" /></Link>; }
function Badge({ children, inverse = false }: { children: React.ReactNode; inverse?: boolean }) { return <span className={`absolute right-3 top-3 rounded-full px-2 py-1 text-[9px] font-black tracking-wide ${inverse ? "bg-white/15 text-white" : "bg-purple-100 text-purple-800"}`}>{children}</span>; }
function SectionHeading({ title, description }: { title: string; description: string }) { return <div className="mb-4"><h2 className="text-xl font-black text-navy-900">{title}</h2><p className="mt-1 text-sm text-clinical-ink/60">{description}</p></div>; }
function Progress({ label, value, icon: Icon }: { label: string; value: string; icon: LucideIcon }) { return <div className="rounded-lg bg-clinical-gray p-4"><Icon className="h-4 w-4 text-purple-700" /><p className="mt-3 text-xs font-bold uppercase tracking-wide text-clinical-ink/50">{label}</p><p className="mt-2 text-xl font-black text-navy-900">{value}</p></div>; }
