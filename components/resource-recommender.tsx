"use client";

import Link from "next/link";
import { ArrowRight, BookOpen, ClipboardList, Copy, Download, FileDown, HeartHandshake, Library, Sparkles, Target } from "lucide-react";
import { useState } from "react";
import { PrivacyWarning } from "@/components/privacy-warning";
import { exportPdf, exportWord } from "@/lib/exporters";
import { gradeBandOptions, settingOptions, severityOptions } from "@/lib/decision-support-config";

type Values = {
  gradeBand: string;
  concern: string;
  severity: string;
  setting: string;
  strengths: string;
  familyChallenges: string;
  schoolChallenges: string;
  interventionsTried: string;
};

const initialValues: Values = {
  gradeBand: "",
  concern: "",
  severity: "",
  setting: "",
  strengths: "",
  familyChallenges: "",
  schoolChallenges: "",
  interventionsTried: ""
};

const relatedCards = [
  { href: "/toolkit-library", title: "Recommended posters", description: "Anger Thermometer, Coping Skills Menu, Attendance Matters, visual supports.", icon: Library },
  { href: "/toolkit-library", title: "Recommended worksheets", description: "Problem solving, reflection, executive functioning, attendance, and coping tools.", icon: ClipboardList },
  { href: "/parent-handouts", title: "Recommended parent flyers", description: "Family-friendly supports and home-school strategy handouts.", icon: BookOpen },
  { href: "/teacher-toolkit", title: "Recommended teacher supports", description: "Classroom strategy guides and consultation tools.", icon: ClipboardList },
  { href: "/goal-bank", title: "Recommended IEP goals", description: "Goal statements, objectives, mastery, and measurement examples.", icon: Target },
  { href: "/accommodation-bank", title: "Recommended accommodations", description: "Classroom, testing, attendance, sensory, organization, and communication supports.", icon: Target },
  { href: "/progress-monitoring", title: "Progress monitoring tools", description: "Track frequency, duration, intensity, attendance, and goal progress.", icon: Target },
  { href: "/community-resources", title: "Community resources", description: "Public agency contacts, eligibility, websites, and referral steps.", icon: HeartHandshake },
  { href: "/cst-thinking-assistant", title: "CST next steps", description: "Explore data needs, interviews, observations, and referral considerations.", icon: Sparkles },
  { href: "/intervention-playbooks", title: "Intervention playbooks", description: "Warning signs, interview questions, school and parent strategies.", icon: BookOpen }
];

export function ResourceRecommender() {
  const [values, setValues] = useState<Values>(initialValues);
  const [output, setOutput] = useState("");
  const [status, setStatus] = useState("");

  function generate() {
    const draft = [
      "What Should I Use? Recommendation Engine 2.0",
      "",
      "De-identified Context",
      `Grade band: ${values.gradeBand || "Not specified"}`,
      `Concern: ${values.concern || "Not specified"}`,
      `Severity: ${values.severity || "Not specified"}`,
      `Setting: ${values.setting || "Not specified"}`,
      `Strengths: ${values.strengths || "Not specified"}`,
      `Family challenges: ${values.familyChallenges || "Not specified"}`,
      `School challenges: ${values.schoolChallenges || "Not specified"}`,
      `Interventions tried: ${values.interventionsTried || "Not specified"}`,
      "",
      "Recommended interventions",
      "- Start with predictable routines, relationship-based check-ins, direct skill teaching, and reinforcement for small attempts.",
      "- Use targeted Tier 2 supports if the concern is recurring or affecting access to learning.",
      "- Consider individualized planning when severity, frequency, or safety impact increases.",
      "",
      "Recommended posters",
      "- Anger Thermometer, Coping Skills Menu, Stop-Think-Choose, Attendance Matters, First/Then Board, or Calm Down Corner based on concern and grade band.",
      "",
      "Recommended worksheets",
      "- Problem Solving Worksheet, Behavior Reflection Sheet, Attendance Reflection, Executive Functioning Planner, Stress Management Plan, or Goal Setting Sheet.",
      "",
      "Recommended parent flyers",
      "- Parent Home Routine Handout, Parent ADHD Support Handout, Parent Anxiety Support Handout, or crisis/resource guidance when appropriate.",
      "",
      "Recommended teacher supports",
      "- Teacher ADHD Strategies, Teacher Anxiety Strategies, classroom break card, visual schedule, private check-in plan, or transition preview supports.",
      "",
      "Recommended IEP goals",
      "- Review goal areas for emotional regulation, attendance, behavior, executive functioning, self-advocacy, coping, peer relationships, or transition skills.",
      "",
      "Recommended accommodations",
      "- Consider chunked directions, visual supports, movement or regulation breaks, discreet help-seeking, previewed transitions, private feedback, and progress check-ins.",
      "",
      "Recommended progress monitoring tools",
      "- Track baseline-aligned data: frequency, duration, intensity, attendance, assignment completion, replacement skill use, coping strategy use, or rating scales.",
      "",
      "Recommended community resources",
      "- Use public resource directory categories for crisis, behavioral health, family support, basic needs, transportation, health coverage, and developmental supports as appropriate.",
      "",
      "Recommended CST next steps",
      "- If concerns persist despite documented supports, use the CST Thinking Assistant to identify data needs, interview questions, observation targets, and referral considerations.",
      "",
      "Suggested follow-up plan",
      "- Choose 1-2 supports to implement first.",
      "- Define a data point to monitor.",
      "- Review response within 2-6 weeks depending on severity.",
      "- Document next steps in district-approved systems outside AdaptSW."
    ].join("\n");

    setOutput(draft);
    setStatus("Recommendations generated.");
  }

  async function copyOutput() {
    if (!output) {
      setStatus("Generate recommendations before copying.");
      return;
    }
    await navigator.clipboard.writeText(output);
    setStatus("Copied.");
  }

  return (
    <div className="space-y-8">
      <section className="overflow-hidden rounded-md border border-clinical-line bg-white shadow-soft">
        <div className="grid gap-6 p-6 lg:grid-cols-[0.9fr_1.1fr] lg:p-8">
          <div>
            <p className="text-sm font-semibold uppercase tracking-wide text-purple-700">Central decision-support engine</p>
            <h2 className="mt-2 max-w-3xl text-4xl font-black tracking-tight text-navy-900">What should I use?</h2>
            <p className="mt-4 max-w-2xl text-sm leading-6 text-clinical-ink/75">
              Match de-identified concerns to interventions, posters, worksheets, parent flyers, teacher supports, IEP goals, accommodations, progress monitoring, community resources, and CST next steps.
            </p>
          </div>
          <div className="grid gap-3 sm:grid-cols-2">
            {relatedCards.slice(0, 6).map((card) => (
              <Link key={card.href + card.title} href={card.href} className="focus-ring rounded-md border border-purple-100 bg-purple-50 p-4 hover:bg-purple-100">
                <p className="text-sm font-bold text-navy-900">{card.title}</p>
                <p className="mt-1 text-xs leading-5 text-clinical-ink/65">{card.description}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <PrivacyWarning extra="Use grade band, concern, severity, setting, strengths, challenges, and interventions tried only. Do not enter direct identifiers." />

      <section className="grid gap-6 xl:grid-cols-[0.85fr_1.15fr]">
        <div className="rounded-md border border-clinical-line bg-white p-5 shadow-soft">
          <h2 className="text-base font-bold text-navy-900">Decision Context</h2>
          <div className="mt-5 grid gap-4 md:grid-cols-2">
            <Select label="Grade band" value={values.gradeBand} onChange={(value) => setValues({ ...values, gradeBand: value })} options={gradeBandOptions} />
            <Select label="Severity" value={values.severity} onChange={(value) => setValues({ ...values, severity: value })} options={severityOptions} />
            <Select label="Setting" value={values.setting} onChange={(value) => setValues({ ...values, setting: value })} options={settingOptions} />
            <Field label="Concern" value={values.concern} onChange={(value) => setValues({ ...values, concern: value })} placeholder="Attendance, anxiety, peer conflict..." />
            <Field label="Strengths" value={values.strengths} onChange={(value) => setValues({ ...values, strengths: value })} placeholder="Skills, interests, trusted adults..." textarea />
            <Field label="Family challenges" value={values.familyChallenges} onChange={(value) => setValues({ ...values, familyChallenges: value })} placeholder="General non-identifying barriers..." textarea />
            <Field label="School challenges" value={values.schoolChallenges} onChange={(value) => setValues({ ...values, schoolChallenges: value })} placeholder="Classroom, attendance, peer, transition barriers..." textarea />
            <Field label="Interventions tried" value={values.interventionsTried} onChange={(value) => setValues({ ...values, interventionsTried: value })} placeholder="Supports, accommodations, referrals, strategies..." textarea />
          </div>
          <button type="button" className="focus-ring mt-6 inline-flex w-full items-center justify-center gap-2 rounded-md bg-navy-900 px-4 py-3 font-semibold text-white hover:bg-navy-800" onClick={generate}>
            <Sparkles className="h-4 w-4" />
            Generate Recommendations
          </button>
          {status ? <p className="mt-4 rounded-md bg-navy-50 p-3 text-sm text-navy-800">{status}</p> : null}
        </div>

        <section className="rounded-md border border-clinical-line bg-white p-5 shadow-soft">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <h2 className="text-lg font-bold text-navy-900">Recommendation Plan</h2>
              <p className="mt-1 text-sm text-clinical-ink/65">Copy or export the decision-support plan.</p>
            </div>
            <div className="flex flex-wrap gap-2">
              <button type="button" className="focus-ring inline-flex items-center gap-2 rounded-md border border-clinical-line px-3 py-2 text-sm font-semibold text-navy-800 hover:bg-navy-50" onClick={copyOutput} disabled={!output}>
                <Copy className="h-4 w-4" />
                Copy
              </button>
              <button type="button" className="focus-ring inline-flex items-center gap-2 rounded-md border border-clinical-line px-3 py-2 text-sm font-semibold text-navy-800 hover:bg-navy-50" onClick={() => exportWord("What Should I Use Recommendation Plan", output)} disabled={!output}>
                <Download className="h-4 w-4" />
                Word
              </button>
              <button type="button" className="focus-ring inline-flex items-center gap-2 rounded-md border border-clinical-line px-3 py-2 text-sm font-semibold text-navy-800 hover:bg-navy-50" onClick={() => exportPdf("What Should I Use Recommendation Plan", output)} disabled={!output}>
                <FileDown className="h-4 w-4" />
                PDF
              </button>
            </div>
          </div>
          <textarea className="focus-ring mt-5 min-h-[620px] w-full rounded-md border border-clinical-line bg-clinical-gray px-4 py-3 text-sm leading-6" placeholder="Generated recommendation plan will appear here." value={output} onChange={(event) => setOutput(event.target.value)} />
        </section>
      </section>

      <section className="rounded-md border border-clinical-line bg-white p-5 shadow-soft">
        <h2 className="text-lg font-bold text-navy-900">Related Resources</h2>
        <div className="mt-4 grid gap-3 md:grid-cols-2 xl:grid-cols-5">
          {relatedCards.map((card) => {
            const Icon = card.icon;
            return (
              <Link key={card.href + card.title} href={card.href} className="focus-ring rounded-md border border-clinical-line bg-clinical-gray p-4 hover:border-purple-200 hover:bg-purple-50">
                <Icon className="h-5 w-5 text-purple-700" />
                <span className="mt-3 block text-sm font-bold text-navy-900">{card.title}</span>
                <span className="mt-2 block text-xs leading-5 text-clinical-ink/65">{card.description}</span>
                <span className="mt-3 inline-flex items-center gap-1 text-xs font-bold text-purple-800">Open <ArrowRight className="h-3.5 w-3.5" /></span>
              </Link>
            );
          })}
        </div>
      </section>
    </div>
  );
}

function Select({ label, value, onChange, options }: { label: string; value: string; onChange: (value: string) => void; options: string[] }) {
  return (
    <label className="block">
      <span className="text-sm font-semibold text-clinical-ink">{label}</span>
      <select className="focus-ring mt-2 w-full rounded-md border border-clinical-line px-3 py-2.5 text-sm" value={value} onChange={(event) => onChange(event.target.value)}>
        <option value="">Select</option>
        {options.map((option) => <option key={option}>{option}</option>)}
      </select>
    </label>
  );
}

function Field({ label, value, onChange, placeholder, textarea = false }: { label: string; value: string; onChange: (value: string) => void; placeholder: string; textarea?: boolean }) {
  return (
    <label className={textarea ? "block md:col-span-2" : "block"}>
      <span className="text-sm font-semibold text-clinical-ink">{label}</span>
      {textarea ? (
        <textarea className="focus-ring mt-2 min-h-24 w-full rounded-md border border-clinical-line px-3 py-2.5 text-sm" placeholder={placeholder} value={value} onChange={(event) => onChange(event.target.value)} />
      ) : (
        <input className="focus-ring mt-2 w-full rounded-md border border-clinical-line px-3 py-2.5 text-sm" placeholder={placeholder} value={value} onChange={(event) => onChange(event.target.value)} />
      )}
    </label>
  );
}
