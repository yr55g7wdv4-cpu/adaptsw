import Link from "next/link";
import { ArrowRight, BookOpen, ClipboardCheck, ClipboardList, FileText, HeartHandshake, ShieldCheck, Target, Users, type LucideIcon } from "lucide-react";
import { PageHeader } from "@/components/page-header";
import { noPhiFeatureGateCopy } from "@/lib/feature-gates";
import { SaveToLibraryButton } from "@/components/save-to-library-button";

const clinicalWorkflows = [
  {
    title: "Document Clinical Work",
    tools: [
      tool("/soap-note", "SOAP Note Generator", "Draft subjective, objective, assessment, and plan language from de-identified session context.", FileText),
      tool("/documents", "DAP / BIRP / GIRP Notes", "Use the Documents Center for DAP, BIRP, progress, contact, crisis, and case-management note templates.", ClipboardList),
      tool("/documents", "Intake Summary", "Organize presenting needs, strengths, risk considerations, supports, and initial recommendations.", FileText),
      tool("/clinical-documentation/discharge-summary", "Discharge Summary", "Draft discharge reason, progress, remaining needs, referrals, and follow-up recommendations.", ClipboardCheck)
    ]
  },
  {
    title: "Plan Treatment And Sessions",
    tools: [
      tool("/iic-toolkit/treatment-plan", "Treatment Plan Builder", "Create goals, objectives, interventions, frequency, progress measures, and review timelines.", Target),
      tool("/session-planner", "Session Planner", "Build structured sessions with activities, discussion prompts, caregiver coaching, and practice tasks.", ClipboardList),
      tool("/parent-handouts", "Parent Coaching Plans", "Generate parent-friendly strategies, routines, scripts, and home practice handouts.", HeartHandshake),
      tool("/group-curriculum", "Group Curriculum Builder", "Plan psychoeducational and skill-building groups with sessions, materials, and reflection prompts.", Users)
    ]
  },
  {
    title: "Assess Risk And Needs",
    tools: [
      tool("/clinical-assessment-center", "Risk Assessment Center", "Review PHQ-9, PHQ-A, GAD-7, SCARED, Vanderbilt guidance, C-SSRS/SAFE-T guidance, ACEs/trauma resources, behavior and substance-use screening guidance.", ShieldCheck),
      tool("/iic-toolkit/safety-plan", "Safety Plan Builder", "Create safety planning prompts for completion through approved clinical workflows outside AdaptSW.", ShieldCheck),
      tool("/clinical-assessment-center", "Assessment Recommendations", "Match concerns to legally distributable tools or official publisher links with scoring and interpretation guidance.", ClipboardCheck),
      tool("/diagnostic-reference-center", "DSM-5-TR Reference Center", "Review original diagnostic summaries, presentations, differentials, assessment references, documentation language, and referral considerations.", BookOpen),
      tool("/progress-monitoring", "Progress Monitoring", "Track symptom trends, functioning, goal progress, safety follow-up, and intervention response with de-identified measures.", Target)
    ]
  },
  {
    title: "Educate And Resource",
    tools: [
      tool("/toolkit-library", "Clinical Handout Library", "Access printable coping, emotional regulation, executive functioning, social skills, attendance, and parent resources.", BookOpen),
      tool("/intervention-engine", "Intervention Engine", "Generate setting-aware recommendations, rationale, session plans, caregiver/school strategies, and red flags.", Target),
      tool("/community-resources", "Community Resource Referrals", "Use public agency information, eligibility notes, referral instructions, and crisis resources.", HeartHandshake),
      tool("/professional-development-center", "Clinical Simulation Lab", "Practice decision-making, ethics, crisis response, documentation, and clinical judgment scenarios.", Users)
    ]
  }
];

const assessmentStandards = ["Scoring guidance where legally allowed", "Official publisher links when licensing is required", "Interpretation guidance", "Clinical judgment disclaimer", "PDF/print support", "Score-range recommendations where appropriate"];

export default function ClinicalToolkitPage() {
  return (
    <div className="space-y-6">
      <PageHeader
        eyebrow="Clinical toolkit"
        title="Clinical Toolkit"
        description="A clinical support workspace for IIC, outpatient, and community-based clinicians: documentation, treatment planning, session structure, risk/assessment guidance, handouts, and progress monitoring."
      />

      <section className="grid gap-4 lg:grid-cols-[1fr_0.85fr]">
        <div className="rounded-md border border-purple-200 bg-purple-50 p-5">
          <h2 className="text-lg font-black text-navy-900">Clinical quality standard</h2>
          <p className="mt-2 text-sm leading-6 text-purple-950">
            Use AdaptSW for educational and professional drafting support only. Complete client-specific records, safety plans, consent, releases, and clinical documentation in approved systems outside AdaptSW.
          </p>
          <div className="mt-4 flex flex-wrap gap-2">
            {assessmentStandards.map((standard) => (
              <span key={standard} className="rounded-md bg-white px-3 py-1.5 text-xs font-bold text-purple-800">{standard}</span>
            ))}
          </div>
        </div>
        <div className="rounded-md border border-amber-200 bg-amber-50 p-5 text-sm leading-6 text-amber-950">
          <p className="font-black">{noPhiFeatureGateCopy}</p>
          <p className="mt-2">Assessment tools and recommendations do not diagnose or replace clinical judgment, supervision, emergency procedures, licensing requirements, or official publisher instructions.</p>
        </div>
      </section>

      {clinicalWorkflows.map((workflow) => (
        <section key={workflow.title} className="space-y-4">
          <h2 className="text-lg font-black text-navy-900">{workflow.title}</h2>
          <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
            {workflow.tools.map((item) => {
              const Icon = item.icon;
              return (
                <article key={`${workflow.title}-${item.title}`} className="flex h-full flex-col rounded-md border border-clinical-line bg-white p-5 shadow-soft">
                  <Icon className="h-5 w-5 text-purple-700" />
                  <h3 className="mt-4 text-base font-black text-navy-900">{item.title}</h3>
                  <p className="mt-2 flex-1 text-sm leading-6 text-clinical-ink/65">{item.description}</p>
                  <Link href={item.href} className="focus-ring mt-4 inline-flex items-center gap-2 rounded-md px-1 py-2 text-sm font-bold text-purple-700">
                    Open tool
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                  <SaveToLibraryButton className="mt-2 w-full" resource={{ title: item.title, type: "Clinical Tool", category: "Clinical Resources", tags: [workflow.title], content: item.description, fileUrl: item.href, sourceTool: "Clinical Toolkit" }} />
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
