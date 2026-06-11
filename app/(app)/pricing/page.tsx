import { CheckCircle2, Clock3, HeartHandshake, ShieldCheck, Sparkles } from "lucide-react";
import { SubscriptionManager } from "@/components/subscription-manager";

const outcomes = [
  "Generate SOAP Notes in seconds",
  "Build intervention plans instantly",
  "Create IEP goals and accommodations",
  "Access evidence-based resources",
  "Get expert guidance with Ask PD Coach 3.0"
];

export default function PricingPage() {
  return <div className="space-y-8">
    <section className="overflow-hidden rounded-lg border border-purple-200 bg-gradient-to-br from-white via-purple-50 to-indigo-50 p-6 shadow-soft sm:p-8 lg:p-10">
      <div className="grid gap-8 lg:grid-cols-[1fr_0.38fr] lg:items-center">
        <div><p className="text-xs font-black uppercase tracking-wide text-purple-700">Plans and pricing</p><h1 className="mt-3 max-w-4xl text-3xl font-black leading-tight text-navy-900 sm:text-4xl">The Complete AI-Powered Platform for School and Clinical Social Workers</h1><p className="mt-4 max-w-3xl text-base leading-7 text-clinical-ink/70 sm:text-lg">Create assessments, interventions, SOAP notes, goals, handouts, social histories, and evidence-based plans in minutes.</p><div className="mt-6 flex flex-wrap gap-3"><a href="#pricing-plans" className="focus-ring inline-flex items-center justify-center rounded-lg bg-gradient-to-r from-purple-700 to-indigo-700 px-5 py-3 text-sm font-bold text-white shadow-sm">Start 7-Day Trial</a><a href="#pricing-plans" className="focus-ring inline-flex items-center justify-center rounded-lg border border-purple-200 bg-white px-5 py-3 text-sm font-bold text-purple-800">Choose Pro</a></div><p className="mt-4 flex items-center gap-2 text-sm font-semibold text-clinical-ink/60"><ShieldCheck className="h-4 w-4 text-emerald-700" />No credit card required for the free trial. Upgrade anytime.</p></div>
        <div className="rounded-lg border border-white bg-white/80 p-5 shadow-sm"><Sparkles className="h-6 w-6 text-purple-700" /><p className="mt-4 text-sm font-black uppercase tracking-wide text-purple-700">Professional value</p><p className="mt-2 text-lg font-black leading-7 text-navy-900">More time for relationships, collaboration, and direct practice.</p><p className="mt-2 text-sm leading-6 text-clinical-ink/65">AdaptSW organizes the drafting, resource, and professional-support work around your judgment.</p></div>
      </div>
    </section>

    <section className="rounded-lg border border-clinical-line bg-white p-6 shadow-soft sm:p-8">
      <div className="flex items-center gap-3"><span className="flex h-11 w-11 items-center justify-center rounded-lg bg-purple-50 text-purple-700"><Clock3 className="h-5 w-5" /></span><div><h2 className="text-2xl font-black text-navy-900">Save Hours Every Week</h2><p className="mt-1 text-sm text-clinical-ink/60">Move common professional workflows from blank page to editable first draft.</p></div></div>
      <div className="mt-6 grid gap-3 sm:grid-cols-2 xl:grid-cols-5">{outcomes.map((outcome) => <div key={outcome} className="rounded-lg border border-clinical-line bg-clinical-gray p-4"><CheckCircle2 className="h-5 w-5 text-purple-700" /><p className="mt-3 text-sm font-bold leading-6 text-navy-900">{outcome}</p></div>)}</div>
    </section>

    <section className="rounded-lg border border-teal-200 bg-teal-50 p-6 sm:p-7"><div className="flex items-start gap-4"><span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-white text-teal-800"><HeartHandshake className="h-5 w-5" /></span><div><p className="text-xs font-black uppercase tracking-wide text-teal-800">Built from real practice</p><p className="mt-2 max-w-4xl text-lg font-black leading-7 text-navy-900">Built by a Licensed Social Worker with 10+ years of experience in school social work, child welfare, crisis intervention, and intensive in-community services.</p></div></div></section>

    <div id="pricing-plans"><SubscriptionManager pricingOnly /></div>
  </div>;
}
