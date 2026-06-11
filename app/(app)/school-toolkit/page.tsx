import Link from "next/link";
import { ArrowRight, ClipboardCheck, ClipboardList, FileText, GraduationCap, HeartHandshake, ShieldCheck, Target, Users, type LucideIcon } from "lucide-react";
import { PageHeader } from "@/components/page-header";
import { StateGuidanceCard } from "@/components/state-preference";
import { noPhiFeatureGateCopy } from "@/lib/feature-gates";
import { SaveToLibraryButton } from "@/components/save-to-library-button";

const schoolWorkflows = [
  {
    title: "Assess and Understand",
    tools: [
      tool("/school-toolkit/social-history-wizard", "Social History Builder", "Guided de-identified history prompts with strengths, needs, family challenges, school concerns, examples, and professional wording.", FileText),
      tool("/present-levels-builder", "Present Levels Generator", "Draft educational impact, functional performance, baseline data, accommodations, and service considerations.", ClipboardList),
      tool("/evaluation-summary", "Evaluation Summary Builder", "Turn school data, observations, caregiver input, and intervention response into a clean evaluation summary.", FileText),
      tool("/eligibility-guide", "Eligibility Guide", "Review educational questions, data sources, eligibility areas, and cautions without determining eligibility in AdaptSW.", ShieldCheck)
    ]
  },
  {
    title: "Plan and Program",
    tools: [
      tool("/iep-goals", "IEP Goal Bank", "Generate measurable goal language, objectives, criteria, and progress-monitoring ideas.", Target),
      tool("/accommodation-bank", "Accommodation Bank", "Find classroom, testing, behavior, communication, executive functioning, and attendance supports.", ClipboardCheck),
      tool("/meeting-prep", "CST Meeting Prep", "Prepare agendas, parent-friendly explanations, questions, decisions, and follow-up checklists.", Users),
      tool("/state-resources", "State Resource Center", "Find licensing, school, crisis, NASW, DOE, special education, and community resource links by state.", GraduationCap)
    ]
  },
  {
    title: "Intervene and Support",
    tools: [
      tool("/school-toolkit/fba-data-collection", "FBA Builder", "Plan antecedent, behavior, consequence, setting-event, function, and data-collection workflows.", ClipboardList),
      tool("/school-toolkit/bip-builder", "BIP Builder", "Draft prevention, replacement skill, reinforcement, response, safety, and monitoring sections.", Target),
      tool("/teacher-toolkit", "Teacher Consultation Tool", "Create classroom strategy guides, language scripts, organization supports, and consultation next steps.", GraduationCap),
      tool("/crisis-toolkit", "Crisis/Safety Planning Tool", "Create de-identified crisis support plans, re-entry planning prompts, and safety follow-up structures.", ShieldCheck)
    ]
  },
  {
    title: "Document and Monitor",
    tools: [
      tool("/documents", "Parent Contact Log", "Use Family & Community document templates for parent meeting summaries, referral letters, and family support plans.", HeartHandshake),
      tool("/progress-monitoring", "Progress Monitoring Dashboard", "Track goal progress, intervention response, attendance, behavior, coping skills, and implementation fidelity.", ClipboardCheck),
      tool("/goal-bank", "Goal Bank", "Search sample goals by topic, grade band, measurement method, and progress-monitoring fit.", Target),
      tool("/nj-cst-hub", "CST Hub", "Use the most comprehensive launch-state CST workflow, timeline, checklist, and meeting-prep resources.", Users)
    ]
  }
];

const qualityFeatures = ["Guided questions", "Professional wording", "Editable drafts", "PDF/Word download", "Examples", "Best-practice tips", "Copy to clipboard", "Saved de-identified drafts where available"];

export default function SchoolToolkitPage() {
  return (
    <div className="space-y-6">
      <PageHeader
        eyebrow="School toolkit"
        title="School Toolkit"
        description="A school social work operating system for assessment, CST thinking, IEP planning, FBA/BIP support, consultation, documentation, state guidance, and progress monitoring."
      />

      <section className="grid gap-4 lg:grid-cols-[1fr_0.8fr]">
        <div className="rounded-md border border-purple-200 bg-purple-50 p-5">
          <h2 className="text-lg font-black text-navy-900">School workflow quality standard</h2>
          <p className="mt-2 text-sm leading-6 text-purple-950">
            Use de-identified context only. Drafts are designed to support professional school social work wording, team preparation, intervention planning, and district-approved documentation outside AdaptSW.
          </p>
          <div className="mt-4 flex flex-wrap gap-2">
            {qualityFeatures.map((feature) => (
              <span key={feature} className="rounded-md bg-white px-3 py-1.5 text-xs font-bold text-purple-800">{feature}</span>
            ))}
          </div>
        </div>
        <div className="rounded-md border border-amber-200 bg-amber-50 p-5 text-sm leading-6 text-amber-950">
          <p className="font-black">{noPhiFeatureGateCopy}</p>
          <p className="mt-2">School outputs are educational drafting supports. Verify special education timelines, consent, notices, eligibility procedures, crisis response, and records requirements through district/state procedures.</p>
        </div>
      </section>

      <StateGuidanceCard context="school" />

      {schoolWorkflows.map((workflow) => (
        <section key={workflow.title} className="space-y-4">
          <h2 className="text-lg font-black text-navy-900">{workflow.title}</h2>
          <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
            {workflow.tools.map((item) => {
              const Icon = item.icon;
              return (
                <article key={item.href} className="flex h-full flex-col rounded-md border border-clinical-line bg-white p-5 shadow-soft">
                  <Icon className="h-5 w-5 text-purple-700" />
                  <h3 className="mt-4 text-base font-black text-navy-900">{item.title}</h3>
                  <p className="mt-2 flex-1 text-sm leading-6 text-clinical-ink/65">{item.description}</p>
                  <Link href={item.href} className="focus-ring mt-4 inline-flex items-center gap-2 rounded-md px-1 py-2 text-sm font-bold text-purple-700">
                    Open tool
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                  <SaveToLibraryButton className="mt-2 w-full" resource={{ title: item.title, type: "School Tool", category: "School Resources", tags: [workflow.title], content: item.description, fileUrl: item.href, sourceTool: "School Toolkit" }} />
                </article>
              );
            })}
          </div>
        </section>
      ))}
    </div>
  );
}

function tool(href: string, title: string, description: string, icon: LucideIcon) {
  return { href, title, description, icon };
}
