"use client";

import { Copy, Download, FileDown, Sparkles } from "lucide-react";
import { useMemo, useState } from "react";
import { EvidenceCard } from "@/components/evidence-card";
import { SaveToLibraryButton } from "@/components/save-to-library-button";
import { WorkflowNextActions } from "@/components/workflow-next-actions";
import { evidenceForConcern } from "@/lib/evidence";
import { exportPdf, exportWord } from "@/lib/exporters";
import { readWorkflowMemory, writeWorkflowMemory } from "@/lib/workflow-memory";

type Mode = "copilot" | "connector";
type Values = Record<string, string>;

const baseFields = [
  ["age", "Age", "Example: 12"], ["grade", "Grade", "Example: Grade 7"],
  ["setting", "Setting", "School, IIC, outpatient, home, crisis"], ["diagnosis", "Diagnosis or suspected diagnosis", "Optional professional consideration"],
  ["presentingProblem", "Presenting problem", "De-identified concern and functional impact"], ["targetBehavior", "Target behavior", "Observable and measurable description"],
  ["currentSupports", "Current supports", "Strategies, services, accommodations, and strengths"], ["riskConcerns", "Risk concerns", "None reported, low, moderate, high, or immediate"]
] as const;

const connectorFields = [
  ["schoolBehavior", "School behavior", "Patterns across classes, routines, peers, and demands"],
  ["homeBehavior", "Home behavior", "General patterns, strengths, routines, and barriers"],
  ["treatmentGoals", "Current treatment goals", "De-identified goals or priority skills"]
] as const;

export function PlatformIntelligenceTool({ mode }: { mode: Mode }) {
  const fields = mode === "copilot" ? baseFields : [...baseFields.slice(0, 4), ...connectorFields, baseFields[6], baseFields[7]];
  const remembered = useMemo(() => readWorkflowMemory()?.values ?? {}, []);
  const [values, setValues] = useState<Values>(() => Object.fromEntries(fields.map(([name]) => [name, remembered[name] ?? ""])));
  const [output, setOutput] = useState("");
  const [status, setStatus] = useState(remembered && Object.keys(remembered).length ? "De-identified workflow context was carried forward. Review it before generating." : "");
  const title = mode === "copilot" ? "AdaptSW Copilot" : "School-Clinical Connector";
  const evidence = evidenceForConcern(values.presentingProblem || values.targetBehavior || values.schoolBehavior, values.setting);

  function generate() {
    const content = mode === "copilot" ? copilotOutput(values) : connectorOutput(values);
    setOutput(content);
    writeWorkflowMemory(title, values);
    setStatus("Professional support draft generated. Review, edit, and localize before use.");
  }

  return <div className="space-y-6">
    <section className="grid gap-6 xl:grid-cols-[0.85fr_1.15fr]">
      <div className="rounded-md border border-clinical-line bg-white p-5 shadow-soft">
        <div className="rounded-md border border-purple-200 bg-purple-50 p-4"><p className="text-xs font-black uppercase tracking-wide text-purple-700">Platform intelligence layer</p><h2 className="mt-1 text-xl font-black text-navy-900">{title}</h2><p className="mt-2 text-sm leading-6 text-clinical-ink/70">{mode === "copilot" ? "Move from need to assessment, intervention, documentation, and next steps in one coordinated workflow." : "Translate shared needs into aligned school supports and clinical treatment priorities."}</p></div>
        <div className="mt-5 grid gap-4 md:grid-cols-2">{fields.map(([name, label, placeholder]) => <label key={name} className={/Problem|Behavior|supports|goals|concerns/i.test(label) ? "md:col-span-2" : ""}><span className="text-sm font-semibold text-clinical-ink">{label}</span>{/Problem|Behavior|supports|goals|concerns/i.test(label) ? <textarea className="focus-ring mt-2 min-h-24 w-full rounded-md border border-clinical-line px-3 py-2.5 text-sm" value={values[name]} placeholder={placeholder} onChange={(event) => setValues({ ...values, [name]: event.target.value })} /> : <input className="focus-ring mt-2 w-full rounded-md border border-clinical-line px-3 py-2.5 text-sm" value={values[name]} placeholder={placeholder} onChange={(event) => setValues({ ...values, [name]: event.target.value })} />}</label>)}</div>
        <button type="button" className="focus-ring mt-5 inline-flex w-full items-center justify-center gap-2 rounded-md bg-navy-900 px-4 py-3 text-sm font-bold text-white hover:bg-navy-800" onClick={generate}><Sparkles className="h-4 w-4" />Generate Coordinated Guidance</button>
        {status ? <p className="mt-3 rounded-md bg-navy-50 p-3 text-sm leading-6 text-navy-800">{status}</p> : null}
      </div>
      <div className="rounded-md border border-clinical-line bg-white p-5 shadow-soft">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between"><div><h2 className="text-lg font-black text-navy-900">Editable professional output</h2><p className="mt-1 text-sm text-clinical-ink/60">No diagnosis, eligibility, or safety determination is made by this tool.</p></div><div className="flex flex-wrap gap-2"><button type="button" disabled={!output} className="focus-ring rounded-md border border-clinical-line p-2 text-navy-800 disabled:opacity-40" aria-label="Copy output" onClick={async () => { await navigator.clipboard.writeText(output); setStatus("Copied."); }}><Copy className="h-4 w-4" /></button><button type="button" disabled={!output} className="focus-ring inline-flex items-center gap-2 rounded-md border border-clinical-line px-3 py-2 text-sm font-semibold disabled:opacity-40" onClick={() => exportWord(title, output)}><Download className="h-4 w-4" />Word</button><button type="button" disabled={!output} className="focus-ring inline-flex items-center gap-2 rounded-md bg-purple-700 px-3 py-2 text-sm font-semibold text-white disabled:opacity-40" onClick={() => exportPdf(title, output)}><FileDown className="h-4 w-4" />PDF</button>{output ? <SaveToLibraryButton resource={{ title, type: mode === "copilot" ? "AI Report" : "School-Clinical Plan", category: mode === "copilot" ? "AI Reports" : "Clinical Resources", tags: [values.setting, values.diagnosis, "Evidence-informed"].filter(Boolean), content: output, sourceTool: title }} /> : null}</div></div>
        <textarea className="focus-ring mt-5 min-h-[650px] w-full rounded-md border border-clinical-line bg-clinical-gray px-4 py-3 text-sm leading-6" value={output} onChange={(event) => setOutput(event.target.value)} placeholder="Coordinated guidance will appear here." />
      </div>
    </section>
    {output ? <EvidenceCard evidence={evidence} /> : null}
    {output ? <WorkflowNextActions source={title} /> : null}
    <section className="rounded-md border border-amber-200 bg-amber-50 p-4 text-sm leading-6 text-amber-950"><span className="font-black">Professional support disclaimer:</span> This tool does not replace professional judgment, establish diagnosis, determine eligibility, or replace crisis procedures. Follow agency, district, state, federal, licensing, supervision, and emergency requirements.</section>
  </div>;
}

function copilotOutput(values: Values) {
  return buildOutput("AdaptSW Copilot Coordinated Guidance", values, [
    ["Assessment Recommendations", ["Clarify duration, frequency, intensity, settings, triggers, functional impact, strengths, and existing response data.", "Select legally distributable screeners or official publisher resources that match the concern and scope of practice."]],
    ["Intervention Recommendations", ["Use explicit skill teaching, guided practice, predictable cues, reinforcement, and gradual generalization.", "Match intensity to severity, risk, feasibility, and response to prior supports."]],
    ["School Accommodations", ["Reduce avoidable barriers while preserving access to instruction and opportunities to practice independence.", "Define who will implement each support, when it is used, and how effectiveness will be reviewed."]],
    ["Parent and Caregiver Strategies", ["Use brief consistent language, predictable routines, co-regulation, and specific reinforcement of the target skill.", "Coordinate expectations across adults without requiring identical responses in every setting."]],
    ["Session Activities", ["Teach one concrete skill, rehearse it with a realistic scenario, and create a simple between-session practice plan."]],
    ["Social Stories and Visual Supports", ["Use a concise first-person sequence showing the situation, expected response, available support, and successful outcome."]],
    ["Progress Monitoring", ["Track one observable outcome, one implementation measure, and a short review interval.", "Review trend, context, and fidelity before changing the plan."]],
    ["Documentation Suggestions", ["Document reported patterns, functional impact, strengths, strategies attempted, response data, collaboration, and follow-up plan using objective language."]],
    ["Next Steps", ["Confirm immediate safety needs, select the smallest feasible next action, assign responsibility, and schedule review."]]
  ]);
}

function connectorOutput(values: Values) {
  return buildOutput("School-Clinical Connector Plan", values, [
    ["Shared Formulation", ["Describe the cross-setting need using observable patterns, functional impact, strengths, and contextual differences rather than labels alone."]],
    ["School Side: IEP Goals", ["Create measurable goals tied to educational access, functional participation, independence, or replacement skills."]],
    ["School Side: Accommodations and Classroom Supports", ["Use antecedent supports, clear routines, visual cues, planned regulation access, check-ins, and reinforcement matched to function and need."]],
    ["School Side: FBA and BIP Considerations", ["Gather antecedent-behavior-consequence and setting-event data before finalizing a function-based plan."]],
    ["School Side: Progress Monitoring", ["Track frequency, duration, latency, intensity, work completion, attendance, or rating-scale trends as appropriate."]],
    ["Clinical Side: Treatment Goals and Objectives", ["Translate the shared need into developmentally appropriate regulation, coping, communication, problem-solving, or caregiver-coaching objectives."]],
    ["Clinical Side: Parent Coaching", ["Practice predictable responses, reinforcement, validation, limit setting, and routines that support generalization."]],
    ["Clinical Side: Session Activities", ["Use modeling, rehearsal, role-play, reflection, and home-school transfer planning."]],
    ["Clinical Side: Discharge Criteria", ["Define functional improvement, independent skill use, reduced support intensity, and a maintenance plan."]],
    ["Coordination Boundaries", ["Share only authorized, necessary information. Clarify roles, consent, communication channels, and which team owns each action."]]
  ]);
}

function buildOutput(title: string, values: Values, sections: Array<[string, string[]]>) {
  const context = Object.entries(values).filter(([, value]) => value.trim()).map(([key, value]) => `${labelize(key)}: ${value}`).join("\n") || "No additional context entered.";
  return [title, "", "De-identified Context", context, "", ...sections.flatMap(([heading, items]) => [heading, ...items.map((item) => `- ${item}`), ""]), "Professional Disclaimer", "- Does not replace professional judgment, establish diagnosis, determine eligibility, or supersede local policy, supervision, or emergency procedures."].join("\n");
}

function labelize(value: string) { return value.replace(/([A-Z])/g, " $1").replace(/^./, (letter) => letter.toUpperCase()); }
