"use client";

import Link from "next/link";
import { Activity, ArrowRight, Award, BookOpen, Brain, Briefcase, CalendarCheck, CheckCircle2, ClipboardList, Copy, FileDown, FileQuestion, Flame, GraduationCap, Layers, Link2, Mail, Printer, RefreshCw, Save, Search, Share2, Sparkles, Target, Trash2 } from "lucide-react";
import { useEffect, useMemo, useState } from "react";
import { StateGuidanceCard } from "@/components/state-preference";
import { createPdCoachPdfBlob, exportPdCoachPdf, exportPdCoachText, exportPdCoachWord, pdCoachTemplates, reportToText, type PdCoachAudience, type PdCoachReport, type PdCoachTemplate } from "@/lib/pd-coach-exports";
import { SaveToLibraryButton } from "@/components/save-to-library-button";

type Difficulty = "Beginner" | "Intermediate" | "Advanced" | "Expert";
type QuestionType = "Multiple Choice" | "Select All That Apply" | "Case Studies" | "Ethics Scenarios" | "Clinical Judgment" | "School Social Work Scenarios" | "Child Welfare Scenarios" | "IIC Scenarios";
type GeneratorMode = "Flashcards" | "Mini Quiz" | "Full Assessment" | "Case Simulation";
type Category =
  | "Ethics"
  | "School Social Work"
  | "Child Welfare"
  | "Trauma"
  | "ADHD"
  | "Autism"
  | "CBT"
  | "DBT"
  | "Motivational Interviewing"
  | "Play Therapy"
  | "Crisis Intervention"
  | "Case Management"
  | "Documentation"
  | "FBA/BIP"
  | "IDEA"
  | "FERPA"
  | "IEP Process"
  | "IIC"
  | "Clinical Decision-Making";

type PracticeQuestion = {
  id: string;
  category: Category;
  difficulty: Difficulty;
  questionType: QuestionType;
  stem: string;
  options: string[];
  answerIndexes: number[];
  explanation: string;
};

type Simulation = {
  title: string;
  category: Category;
  difficulty: Difficulty;
  scenario: string;
  decisionPoints: string[];
  coachingLens: string;
};

type Training = {
  id: string;
  title: string;
  hours: number;
  certificate: string;
};

type CoachSection = {
  title: string;
  body: string[];
};

type SavedCoachResponse = {
  id: string;
  title: string;
  createdAt: string;
  tags: string[];
  notes: string;
  question: string;
  sections: CoachSection[];
  template: PdCoachTemplate;
  audience: PdCoachAudience;
};

const pdCoachLibraryKey = "adaptsw-pd-coach-library-v1";

const categories: Category[] = ["Ethics", "School Social Work", "Child Welfare", "Trauma", "ADHD", "Autism", "CBT", "DBT", "Motivational Interviewing", "Play Therapy", "Crisis Intervention", "Case Management", "Documentation", "FBA/BIP", "IDEA", "FERPA", "IEP Process", "IIC", "Clinical Decision-Making"];
const questionTypes: QuestionType[] = ["Multiple Choice", "Select All That Apply", "Case Studies", "Ethics Scenarios", "Clinical Judgment", "School Social Work Scenarios", "Child Welfare Scenarios", "IIC Scenarios"];
const difficulties: Difficulty[] = ["Beginner", "Intermediate", "Advanced", "Expert"];
const modes: GeneratorMode[] = ["Flashcards", "Mini Quiz", "Full Assessment", "Case Simulation"];
const focusSkills = ["safety", "engagement", "assessment", "documentation", "consultation", "cultural humility", "strengths-based planning", "goal setting", "collaboration", "follow-up"];

const theoryLibrary = [
  ["Systems Theory", "Looks at patterns, roles, feedback loops, and relationships across a larger system."],
  ["Ecological Perspective", "Frames concerns through person-in-environment fit across family, school, community, culture, and policy."],
  ["Strengths Perspective", "Centers capacities, resources, resilience, preferences, and protective factors."],
  ["CBT", "Connects thoughts, feelings, behaviors, coping skills, and structured practice."],
  ["DBT", "Emphasizes mindfulness, distress tolerance, emotion regulation, and interpersonal effectiveness."],
  ["Solution-Focused", "Uses exceptions, scaling, preferred future, and small next steps."],
  ["Task-Centered", "Breaks agreed goals into practical tasks with review and adjustment."],
  ["Motivational Interviewing", "Uses collaboration, evocation, autonomy support, and change talk."]
];

const scenarioFrames: Record<Category, string[]> = Object.fromEntries(categories.map((category) => [category, framesFor(category)])) as Record<Category, string[]>;
const starterQuestionBank = buildStarterQuestionBank();

export function ProfessionalDevelopmentCenter() {
  const [mode, setMode] = useState<GeneratorMode>("Mini Quiz");
  const [category, setCategory] = useState<Category>("Ethics");
  const [difficulty, setDifficulty] = useState<Difficulty>("Beginner");
  const [questionType, setQuestionType] = useState<QuestionType>("Multiple Choice");
  const [generatedQuestions, setGeneratedQuestions] = useState<PracticeQuestion[]>(() => generateQuestions("Ethics", "Beginner", "Multiple Choice", 10));
  const [selectedAnswers, setSelectedAnswers] = useState<Record<string, number[]>>({});
  const [scoreboard, setScoreboard] = useState<Record<Category, { correct: number; total: number }>>(emptyScoreboard());
  const [completed, setCompleted] = useState(0);
  const [streak, setStreak] = useState(0);
  const [trainings, setTrainings] = useState<Training[]>([{ id: "starter", title: "Ethics Review", hours: 1.5, certificate: "Internal note" }]);
  const [trainingTitle, setTrainingTitle] = useState("");
  const [trainingHours, setTrainingHours] = useState("1");
  const [certificate, setCertificate] = useState("");
  const [coachPrompt, setCoachPrompt] = useState("");
  const [coachSections, setCoachSections] = useState<CoachSection[]>([]);
  const [professionalDevelopmentMode, setProfessionalDevelopmentMode] = useState(false);
  const [caseCoachingMode, setCaseCoachingMode] = useState(false);
  const [coachGradeBand, setCoachGradeBand] = useState("Elementary");
  const [coachConcern, setCoachConcern] = useState("");
  const [coachSchoolConcerns, setCoachSchoolConcerns] = useState("");
  const [coachFamilyConcerns, setCoachFamilyConcerns] = useState("");
  const [expandedCoachSections, setExpandedCoachSections] = useState<Record<string, boolean>>({});
  const [exportTemplate, setExportTemplate] = useState<PdCoachTemplate>("Professional Development Summary");
  const [coachAudience, setCoachAudience] = useState<PdCoachAudience>("Professional");
  const [friendlySections, setFriendlySections] = useState<CoachSection[]>([]);
  const [shareOpen, setShareOpen] = useState(false);
  const [coachStatus, setCoachStatus] = useState("");
  const [savedCoachResponses, setSavedCoachResponses] = useState<SavedCoachResponse[]>([]);
  const [libraryReady, setLibraryReady] = useState(false);
  const [librarySearch, setLibrarySearch] = useState("");
  const [generatedCards, setGeneratedCards] = useState(() => generateFlashcards("Ethics", "Beginner"));
  const [generatedSimulation, setGeneratedSimulation] = useState<Simulation>(() => generateSimulation("Ethics", "Beginner"));

  const strengths = useMemo(() => rankedCategories(scoreboard, "desc").slice(0, 4), [scoreboard]);
  const weaknesses = useMemo(() => rankedCategories(scoreboard, "asc").slice(0, 4), [scoreboard]);
  const ceHours = trainings.reduce((total, item) => total + item.hours, 0);
  const ceProgress = Math.min(100, Math.round((ceHours / 20) * 100));
  const displayedCoachSections = friendlySections.length ? friendlySections : coachSections;
  const displayedCoachResponse = formatCoachSections(displayedCoachSections);
  const filteredCoachLibrary = savedCoachResponses.filter((item) => [item.title, item.question, item.tags.join(" "), item.notes].join(" ").toLowerCase().includes(librarySearch.trim().toLowerCase()));

  useEffect(() => {
    try {
      const saved = window.localStorage.getItem(pdCoachLibraryKey);
      if (saved) setSavedCoachResponses(JSON.parse(saved) as SavedCoachResponse[]);
    } catch {
      setCoachStatus("Saved library could not be loaded in this browser.");
    } finally {
      setLibraryReady(true);
    }
  }, []);

  useEffect(() => {
    if (!libraryReady) return;
    window.localStorage.setItem(pdCoachLibraryKey, JSON.stringify(savedCoachResponses));
  }, [libraryReady, savedCoachResponses]);

  function generateContent() {
    if (mode === "Flashcards") {
      setGeneratedCards(generateFlashcards(category, difficulty));
      return;
    }
    if (mode === "Case Simulation") {
      setGeneratedSimulation(generateSimulation(category, difficulty));
      return;
    }
    setGeneratedQuestions(generateQuestions(category, difficulty, questionType, mode === "Mini Quiz" ? 10 : 50));
    setSelectedAnswers({});
  }

  function answerQuestion(question: PracticeQuestion, answerIndex: number) {
    const current = selectedAnswers[question.id] ?? [];
    const next = question.questionType === "Select All That Apply"
      ? current.includes(answerIndex) ? current.filter((item) => item !== answerIndex) : [...current, answerIndex]
      : [answerIndex];
    const finalized = question.questionType !== "Select All That Apply";
    setSelectedAnswers({ ...selectedAnswers, [question.id]: next });
    if (!finalized || current.length) return;
    recordAnswer(question, sameAnswers(next, question.answerIndexes));
  }

  function checkSelectAll(question: PracticeQuestion) {
    const selected = selectedAnswers[question.id] ?? [];
    if (!selected.length || selectedAnswers[`${question.id}-scored`]) return;
    setSelectedAnswers({ ...selectedAnswers, [`${question.id}-scored`]: [1] });
    recordAnswer(question, sameAnswers(selected, question.answerIndexes));
  }

  function recordAnswer(question: PracticeQuestion, correct: boolean) {
    setScoreboard((current) => ({
      ...current,
      [question.category]: {
        correct: current[question.category].correct + (correct ? 1 : 0),
        total: current[question.category].total + 1
      }
    }));
    setCompleted((value) => value + 1);
    setStreak((value) => correct ? value + 1 : 0);
  }

  function addTraining() {
    if (!trainingTitle.trim()) return;
    setTrainings([...trainings, { id: `${Date.now()}`, title: trainingTitle.trim(), hours: Math.max(0.25, Number(trainingHours) || 1), certificate: certificate.trim() || "Certificate/reference not entered" }]);
    setTrainingTitle("");
    setTrainingHours("1");
    setCertificate("");
  }

  function askCoach() {
    const topic = detectCoachTopic(coachPrompt || coachConcern || category, category);
    const sections = generateEliteCoachSections({
      topic,
      prompt: coachPrompt,
      category,
      difficulty,
      professionalDevelopmentMode,
      caseCoachingMode,
      gradeBand: coachGradeBand,
      concern: coachConcern,
      schoolConcerns: coachSchoolConcerns,
      familyConcerns: coachFamilyConcerns
    });
    setCoachSections(sections);
    setFriendlySections([]);
    setCoachAudience("Professional");
    setCoachStatus("Professional guidance generated.");
    setExpandedCoachSections(Object.fromEntries(sections.map((section) => [section.title, true])));
  }

  function currentCoachReport(overrides?: Partial<PdCoachReport>): PdCoachReport {
    return {
      question: coachPrompt || coachConcern || `Guidance about ${category}`,
      sections: buildExportSections(displayedCoachSections),
      template: exportTemplate,
      audience: coachAudience,
      ...overrides
    };
  }

  function generateFriendlyVersion(audience: PdCoachAudience) {
    setCoachAudience(audience);
    if (audience === "Professional") {
      setFriendlySections([]);
      setCoachStatus("Professional version restored.");
      return;
    }
    setFriendlySections(coachSections.map((section) => ({
      title: friendlyHeading(section.title, audience),
      body: section.body.map((paragraph) => friendlyLanguage(paragraph, audience))
    })));
    setCoachStatus(`${audience} version generated.`);
  }

  function prepareCompanionDocument(template: PdCoachTemplate, audience: PdCoachAudience, label: string) {
    setExportTemplate(template);
    generateFriendlyVersion(audience);
    setCoachStatus(`${label} prepared. Review the response, then export or save it.`);
  }

  function saveCoachResponse() {
    if (!displayedCoachSections.length) return;
    const createdAt = new Date().toISOString();
    const saved: SavedCoachResponse = {
      id: `${Date.now()}`,
      title: `${exportTemplate}: ${coachConcern || category}`,
      createdAt,
      tags: Array.from(new Set([category, difficulty, coachGradeBand, coachAudience])),
      notes: "",
      question: currentCoachReport().question,
      sections: currentCoachReport().sections,
      template: exportTemplate,
      audience: coachAudience
    };
    setSavedCoachResponses((current) => [saved, ...current]);
    setCoachStatus("Saved to My PD Coach Library in this browser.");
  }

  async function copyCoachLink() {
    await navigator.clipboard.writeText(`${window.location.origin}${window.location.pathname}#ask-pd-coach`);
    setCoachStatus("PD Coach page link copied.");
  }

  function emailCoachReport() {
    const report = currentCoachReport();
    window.location.href = `mailto:?subject=${encodeURIComponent(report.template)}&body=${encodeURIComponent(`${report.question}\n\n${reportToText(report)}`)}`;
  }

  async function shareCoachPdf() {
    const report = currentCoachReport();
    const blob = createPdCoachPdfBlob(report);
    const file = new File([blob], "PDCoach_Report.pdf", { type: "application/pdf" });
    if (navigator.share && (!navigator.canShare || navigator.canShare({ files: [file] }))) {
      await navigator.share({ title: report.template, text: report.question, files: [file] });
      return;
    }
    exportPdCoachPdf(report);
    setCoachStatus("PDF downloaded because file sharing is not available in this browser.");
  }

  return (
    <div className="space-y-8">
      <section className="overflow-hidden rounded-md border border-clinical-line bg-white shadow-soft">
        <div className="grid gap-6 p-6 lg:grid-cols-[1fr_0.9fr] lg:p-8">
          <div>
            <p className="text-sm font-semibold uppercase tracking-wide text-purple-700">Professional development for social workers</p>
            <h2 className="mt-2 max-w-3xl text-4xl font-black tracking-tight text-navy-900">Professional Development Center</h2>
            <p className="mt-4 max-w-3xl text-sm leading-6 text-clinical-ink/75">
              A no-PHI professional learning workspace for knowledge review, practice questions, clinical simulations, ethics reasoning, career development, CE tracking, and AI-guided study support.
            </p>
          </div>
          <div className="rounded-md border border-purple-200 bg-purple-50 p-5">
            <p className="text-xl font-black leading-snug text-navy-900">No Client Records. No EHR. No PHI Storage. Professional Development for Social Workers.</p>
            <p className="mt-3 text-sm font-medium leading-6 text-purple-950">Educational and professional development use only. Do not enter names, contact information, client records, PHI, PII, or identifying case details.</p>
          </div>
        </div>
      </section>

      <div id="ask-pd-coach">
      <Panel>
        <SectionTitle icon={Sparkles} title="Ask PD Coach 3.0" subtitle="Senior school social worker, CST mentor, behavior consultant, SEL/PBIS coach, and professional development trainer style guidance." />
        <div className="mt-5 rounded-md border border-purple-100 bg-purple-50 p-4 text-sm leading-6 text-purple-950">
          Educational and professional support only. Ask PD Coach does not provide legal or medical advice and does not replace professional judgment, supervision, diagnosis, eligibility decisions, clinical assessment, agency or district policy, or emergency procedures. No Client Records. No EHR. No PHI Storage. No PII Collection. Do not enter identifying case details.
        </div>
        <div className="mt-5 grid gap-4 rounded-md border border-clinical-line bg-clinical-gray p-4 md:grid-cols-2">
          <Select label="Export document type" value={exportTemplate} onChange={(value) => setExportTemplate(value as PdCoachTemplate)} options={pdCoachTemplates} />
          <Select label="Language version" value={coachAudience} onChange={(value) => generateFriendlyVersion(value as PdCoachAudience)} options={["Professional", "Parent-friendly", "Teacher-friendly", "Student-friendly"]} />
        </div>
        <div className="mt-5 grid gap-4 lg:grid-cols-[1fr_0.4fr]">
          <textarea className="focus-ring min-h-36 w-full rounded-md border border-clinical-line px-3 py-2.5 text-sm" placeholder="Ask for expert guidance. Example: How should I support a middle school student with school refusal and anxiety? Do not enter names, dates, IDs, addresses, phone numbers, emails, or identifying details." value={coachPrompt} onChange={(event) => setCoachPrompt(event.target.value)} />
          <div className="space-y-3 rounded-md border border-clinical-line bg-clinical-gray p-4">
            <Toggle label="Professional Development Mode" checked={professionalDevelopmentMode} onChange={setProfessionalDevelopmentMode} />
            <Toggle label="Coach Me Through This Case" checked={caseCoachingMode} onChange={setCaseCoachingMode} />
            <p className="text-xs leading-5 text-clinical-ink/60">PD Mode adds workshop-style objectives, case examples, reflection questions, and action steps.</p>
          </div>
        </div>
        {caseCoachingMode ? (
          <div className="mt-4 grid gap-4 md:grid-cols-2">
            <Select label="Grade band" value={coachGradeBand} onChange={setCoachGradeBand} options={["Pre-K", "Elementary", "Middle School", "High School"]} />
            <label>
              <span className="text-sm font-semibold text-clinical-ink">Concern</span>
              <input className="focus-ring mt-2 w-full rounded-md border border-clinical-line px-3 py-2.5 text-sm" value={coachConcern} onChange={(event) => setCoachConcern(event.target.value)} placeholder="Attendance, anxiety, behavior, ADHD, autism..." />
            </label>
            <label>
              <span className="text-sm font-semibold text-clinical-ink">School concerns</span>
              <textarea className="focus-ring mt-2 min-h-24 w-full rounded-md border border-clinical-line px-3 py-2.5 text-sm" value={coachSchoolConcerns} onChange={(event) => setCoachSchoolConcerns(event.target.value)} placeholder="De-identified attendance, classroom, peer, academic, or behavior patterns." />
            </label>
            <label>
              <span className="text-sm font-semibold text-clinical-ink">Family concerns</span>
              <textarea className="focus-ring mt-2 min-h-24 w-full rounded-md border border-clinical-line px-3 py-2.5 text-sm" value={coachFamilyConcerns} onChange={(event) => setCoachFamilyConcerns(event.target.value)} placeholder="General non-identifying family stressors, barriers, strengths, or support needs." />
            </label>
          </div>
        ) : null}
        <button type="button" className="focus-ring mt-4 inline-flex w-full items-center justify-center gap-2 rounded-md bg-navy-900 px-4 py-3 text-sm font-semibold text-white hover:bg-navy-800" onClick={askCoach}>
          <Sparkles className="h-4 w-4" />
          Generate Expert Coaching Response
        </button>
        {coachSections.length ? (
          <div className="mt-6 space-y-6">
            <div className="grid gap-4 xl:grid-cols-[0.35fr_1fr]">
              <aside className="rounded-md border border-clinical-line bg-clinical-gray p-4">
                <h3 className="text-sm font-black text-navy-900">Table of Contents</h3>
                <div className="mt-3 space-y-2">
                  {displayedCoachSections.map((section, index) => (
                    <a key={section.title} className="focus-ring block rounded-md px-3 py-2 text-sm font-semibold text-navy-800 hover:bg-white" href={`#coach-section-${index + 1}`}>
                      {index + 1}. {section.title}
                    </a>
                  ))}
                </div>
              </aside>
              <div className="space-y-3">
                <p className="rounded-md bg-white p-3 text-sm leading-6 text-clinical-ink/70">Exporting as <span className="font-bold text-navy-900">{exportTemplate}</span> for a <span className="font-bold text-navy-900">{coachAudience}</span> audience.</p>
                <div className="flex flex-wrap gap-2">
                  {["ADHD", "Anxiety", "Autism", "Behavior", "Attendance", "Executive Functioning", "Trauma", "Social Skills"].map((topic) => (
                    <button key={topic} type="button" className="focus-ring rounded-md bg-purple-50 px-3 py-2 text-sm font-bold text-purple-800 hover:bg-purple-100" onClick={() => setCoachPrompt(`Provide expert school social work coaching on ${topic}.`)}>
                      {topic}
                    </button>
                  ))}
                </div>
              </div>
            </div>
            <div className="space-y-4">
              {displayedCoachSections.map((section, index) => {
                const expanded = expandedCoachSections[section.title] ?? true;
                return (
                  <section key={section.title} id={`coach-section-${index + 1}`} className="rounded-md border border-clinical-line bg-white p-5 shadow-soft">
                    <button type="button" className="focus-ring flex w-full items-center justify-between gap-3 text-left" onClick={() => setExpandedCoachSections((current) => ({ ...current, [section.title]: !expanded }))}>
                      <h3 className="text-lg font-black text-navy-900">{index + 1}. {section.title}</h3>
                      <span className="rounded-md bg-clinical-gray px-2.5 py-1 text-xs font-bold text-navy-700">{expanded ? "Collapse" : "Expand"}</span>
                    </button>
                    {expanded ? (
                      <div className="mt-4 space-y-3 text-sm leading-6 text-clinical-ink/78">
                        {section.body.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
                      </div>
                    ) : null}
                  </section>
                );
              })}
            </div>
            <div className="rounded-md border border-clinical-line bg-white p-4 shadow-soft">
              <div className="flex items-start gap-3">
                <span className="rounded-md bg-purple-100 p-2 text-purple-700"><Sparkles className="h-4 w-4" /></span>
                <div>
                  <p className="text-sm font-black text-navy-900">Generate a companion document</p>
                  <p className="mt-1 text-sm leading-6 text-clinical-ink/65">Turn this guidance into a ready-to-export resource for practice, families, or school teams.</p>
                </div>
              </div>
              <div className="mt-4 grid gap-2 sm:grid-cols-2 xl:grid-cols-5">
                <button type="button" className="focus-ring rounded-md border border-clinical-line bg-clinical-gray px-3 py-2.5 text-sm font-semibold text-navy-800 hover:bg-purple-50" onClick={() => prepareCompanionDocument("Training Handout", "Professional", "Training handout")}>Generate Handout</button>
                <button type="button" className="focus-ring rounded-md border border-clinical-line bg-clinical-gray px-3 py-2.5 text-sm font-semibold text-navy-800 hover:bg-purple-50" onClick={() => prepareCompanionDocument("Parent Coaching Guide", "Parent-friendly", "Parent letter")}>Generate Parent Letter</button>
                <button type="button" className="focus-ring rounded-md border border-clinical-line bg-clinical-gray px-3 py-2.5 text-sm font-semibold text-navy-800 hover:bg-purple-50" onClick={() => prepareCompanionDocument("Clinical Intervention Guide", "Professional", "Intervention plan")}>Generate Intervention Plan</button>
                <button type="button" className="focus-ring rounded-md border border-clinical-line bg-clinical-gray px-3 py-2.5 text-sm font-semibold text-navy-800 hover:bg-purple-50" onClick={() => prepareCompanionDocument("Professional Development Summary", "Professional", "Session plan")}>Generate Session Plan</button>
                <button type="button" className="focus-ring rounded-md border border-clinical-line bg-clinical-gray px-3 py-2.5 text-sm font-semibold text-navy-800 hover:bg-purple-50" onClick={() => prepareCompanionDocument("School Team Resource", "Teacher-friendly", "School recommendations")}>Generate School Recommendations</button>
              </div>
            </div>
            <div className="rounded-md border border-purple-200 bg-purple-50 p-4">
              <p className="text-sm font-black text-navy-900">Response actions</p>
              <div className="mt-3 grid gap-2 sm:grid-cols-2 lg:grid-cols-6">
                <button type="button" className="focus-ring inline-flex items-center justify-center gap-2 rounded-md border border-purple-200 bg-white px-3 py-2.5 text-sm font-semibold text-navy-800 hover:bg-purple-100" onClick={async () => { await navigator.clipboard.writeText(displayedCoachResponse); setCoachStatus("Response copied."); }}><Copy className="h-4 w-4" />Copy</button>
                <SaveToLibraryButton className="w-full bg-white" resource={{ title: `${exportTemplate}: ${coachConcern || category}`, type: exportTemplate, category: "Ask PD Coach Results", tags: [category, difficulty, coachGradeBand, coachAudience], content: displayedCoachResponse, sourceTool: "Ask PD Coach 3.0" }} />
                <button type="button" className="focus-ring inline-flex items-center justify-center gap-2 rounded-md bg-navy-900 px-3 py-2.5 text-sm font-semibold text-white hover:bg-navy-800" onClick={() => exportPdCoachWord(currentCoachReport())}><FileDown className="h-4 w-4" />Word</button>
                <button type="button" className="focus-ring inline-flex items-center justify-center gap-2 rounded-md bg-purple-700 px-3 py-2.5 text-sm font-semibold text-white hover:bg-purple-800" onClick={() => exportPdCoachPdf(currentCoachReport())}><FileDown className="h-4 w-4" />PDF</button>
                <button type="button" className="focus-ring inline-flex items-center justify-center gap-2 rounded-md border border-purple-200 bg-white px-3 py-2.5 text-sm font-semibold text-navy-800 hover:bg-purple-100" onClick={() => exportPdCoachText(currentCoachReport())}><FileDown className="h-4 w-4" />Text</button>
                <button type="button" className="focus-ring inline-flex items-center justify-center gap-2 rounded-md border border-purple-200 bg-white px-3 py-2.5 text-sm font-semibold text-navy-800 hover:bg-purple-100" onClick={() => setShareOpen((current) => !current)}><Share2 className="h-4 w-4" />Share</button>
              </div>
              {shareOpen ? (
                <div className="mt-3 grid gap-2 sm:grid-cols-2 lg:grid-cols-4">
                  <button type="button" className="focus-ring inline-flex items-center justify-center gap-2 rounded-md bg-white px-3 py-2.5 text-sm font-semibold text-navy-800" onClick={copyCoachLink}><Link2 className="h-4 w-4" />Copy Link</button>
                  <button type="button" className="focus-ring inline-flex items-center justify-center gap-2 rounded-md bg-white px-3 py-2.5 text-sm font-semibold text-navy-800" onClick={emailCoachReport}><Mail className="h-4 w-4" />Email Report</button>
                  <button type="button" className="focus-ring inline-flex items-center justify-center gap-2 rounded-md bg-white px-3 py-2.5 text-sm font-semibold text-navy-800" onClick={shareCoachPdf}><Share2 className="h-4 w-4" />Share PDF</button>
                  <button type="button" className="focus-ring inline-flex items-center justify-center gap-2 rounded-md bg-white px-3 py-2.5 text-sm font-semibold text-navy-800" onClick={() => printCoachResponse(displayedCoachResponse)}><Printer className="h-4 w-4" />Print Report</button>
                </div>
              ) : null}
              {coachStatus ? <p className="mt-3 text-sm font-semibold text-purple-950">{coachStatus}</p> : null}
            </div>
          </div>
        ) : (
          <div className="mt-4 rounded-md border border-dashed border-clinical-line bg-clinical-gray p-6 text-center text-sm text-clinical-ink/65">
            Ask PD Coach 3.0 response will appear here with sections, citations, scripts, related tools, and follow-up questions.
          </div>
        )}
      </Panel>
      </div>

      <div id="my-pd-coach-library">
      <Panel>
        <SectionTitle icon={BookOpen} title="My PD Coach Library" subtitle="Saved de-identified guidance stored locally in this browser." />
        <label id="my-pd-coach-library-search" className="mt-5 block">
          <span className="text-sm font-semibold text-clinical-ink">Search saved responses</span>
          <span className="mt-2 flex items-center gap-2 rounded-md border border-clinical-line px-3 py-2.5"><Search className="h-4 w-4 text-clinical-ink/50" /><input className="w-full bg-transparent text-sm outline-none" value={librarySearch} onChange={(event) => setLibrarySearch(event.target.value)} placeholder="Search title, question, tags, or notes" /></span>
        </label>
        <div id="my-pd-coach-library-recent" className="mt-5 grid gap-4 lg:grid-cols-2">
          {filteredCoachLibrary.map((saved) => {
            const report: PdCoachReport = { question: saved.question, sections: saved.sections, template: saved.template, audience: saved.audience, generatedAt: saved.createdAt };
            return (
              <article key={saved.id} className="rounded-md border border-clinical-line bg-clinical-gray p-4">
                <div className="flex items-start justify-between gap-3">
                  <div><h3 className="font-black text-navy-900">{saved.title}</h3><p className="mt-1 text-xs font-semibold text-clinical-ink/55">{new Date(saved.createdAt).toLocaleDateString()} / {saved.audience}</p></div>
                  <button type="button" aria-label="Delete saved response" className="focus-ring rounded-md p-2 text-clinical-ink/55 hover:bg-white hover:text-red-700" onClick={() => setSavedCoachResponses((current) => current.filter((item) => item.id !== saved.id))}><Trash2 className="h-4 w-4" /></button>
                </div>
                <p className="mt-3 line-clamp-2 text-sm leading-6 text-clinical-ink/70">{saved.question}</p>
                <div className="mt-3 flex flex-wrap gap-2">{saved.tags.map((tag) => <span key={tag} className="rounded-md bg-white px-2 py-1 text-xs font-bold text-purple-800">{tag}</span>)}</div>
                <textarea className="focus-ring mt-4 min-h-20 w-full rounded-md border border-clinical-line bg-white px-3 py-2 text-sm" value={saved.notes} onChange={(event) => setSavedCoachResponses((current) => current.map((item) => item.id === saved.id ? { ...item, notes: event.target.value } : item))} placeholder="Edit private professional notes. Do not enter identifying information." />
                <div className="mt-3 grid gap-2 sm:grid-cols-3">
                  <button type="button" className="focus-ring rounded-md border border-clinical-line bg-white px-3 py-2 text-sm font-semibold text-navy-800" onClick={() => exportPdCoachWord(report)}>Word</button>
                  <button type="button" className="focus-ring rounded-md border border-clinical-line bg-white px-3 py-2 text-sm font-semibold text-navy-800" onClick={() => exportPdCoachPdf(report)}>PDF</button>
                  <button type="button" className="focus-ring rounded-md border border-clinical-line bg-white px-3 py-2 text-sm font-semibold text-navy-800" onClick={() => exportPdCoachText(report)}>Text</button>
                </div>
              </article>
            );
          })}
        </div>
        {!filteredCoachLibrary.length ? <p className="mt-5 rounded-md border border-dashed border-clinical-line p-6 text-center text-sm text-clinical-ink/60">No saved PD Coach responses match this search.</p> : null}
      </Panel>
      <span id="my-pd-coach-library-favorites" className="sr-only">Favorites</span>
      </div>

      <section className="grid gap-4 md:grid-cols-2 xl:grid-cols-5">
        <Metric icon={FileQuestion} label="Starter Questions" value={`${starterQuestionBank.length}+`} />
        <Metric icon={CheckCircle2} label="Questions Completed" value={`${completed}`} />
        <Metric icon={Flame} label="Learning Streak" value={`${streak}`} />
        <Metric icon={CalendarCheck} label="CE Progress" value={`${ceProgress}%`} />
        <Metric icon={Award} label="Difficulty Levels" value="4" />
      </section>

      <StateGuidanceCard context="professional" />

      <ModuleGrid />

      <section className="grid gap-6 xl:grid-cols-[0.82fr_1.18fr]">
        <div className="space-y-6">
          <Panel>
            <SectionTitle icon={Sparkles} title="Practice Questions" subtitle="500+ starter questions plus unlimited original generated items." />
            <div className="mt-5 grid gap-4">
              <Select label="Generate" value={mode} onChange={(value) => setMode(value as GeneratorMode)} options={modes} />
              <Select label="Knowledge area" value={category} onChange={(value) => setCategory(value as Category)} options={categories} />
              <Select label="Difficulty" value={difficulty} onChange={(value) => setDifficulty(value as Difficulty)} options={difficulties} />
              <Select label="Question type" value={questionType} onChange={(value) => setQuestionType(value as QuestionType)} options={questionTypes} />
              <button type="button" className="focus-ring inline-flex items-center justify-center gap-2 rounded-md bg-navy-900 px-4 py-3 text-sm font-semibold text-white hover:bg-navy-800" onClick={generateContent}>
                <RefreshCw className="h-4 w-4" />
                Generate
              </button>
            </div>
          </Panel>

          <Panel>
            <SectionTitle icon={Target} title="Learning Goals Dashboard" subtitle="Session-only strengths, weaknesses, and next-step recommendations." />
            <div className="mt-5 grid gap-4 md:grid-cols-2">
              <ProgressList title="Category Strengths" items={strengths} scoreboard={scoreboard} />
              <ProgressList title="Category Weaknesses" items={weaknesses} scoreboard={scoreboard} />
            </div>
            <p className="mt-4 rounded-md bg-purple-50 p-3 text-sm font-semibold text-purple-950">Recommended learning pathway: {weaknesses[0] ?? category} at {difficulty} level.</p>
          </Panel>
        </div>

        <Panel>
          {mode === "Flashcards" ? (
            <FlashcardPanel cards={generatedCards} />
          ) : mode === "Case Simulation" ? (
            <SimulationPanel simulation={generatedSimulation} />
          ) : (
            <QuestionPanel questions={generatedQuestions} selectedAnswers={selectedAnswers} onAnswer={answerQuestion} onCheckSelectAll={checkSelectAll} />
          )}
        </Panel>
      </section>

      <section className="grid gap-6 xl:grid-cols-2">
        <Panel>
          <SectionTitle icon={BookOpen} title="Knowledge Hub" subtitle="Original summaries for professional development modules." />
          <KnowledgeHub />
        </Panel>
        <Panel>
          <SectionTitle icon={Brain} title="Social Work Theory Library" subtitle="Theory summaries for real-world practice and supervision." />
          <TheoryLibrary />
        </Panel>
      </section>

      <section className="grid gap-6 xl:grid-cols-2">
        <Panel>
          <SectionTitle icon={Activity} title="Clinical Simulation Lab" subtitle="Interactive-style decision exercises and case simulations." />
          <SimulationPanel simulation={generatedSimulation} />
          <button type="button" className="focus-ring mt-4 inline-flex w-full items-center justify-center gap-2 rounded-md border border-clinical-line px-4 py-3 text-sm font-semibold text-navy-800 hover:bg-navy-50" onClick={() => setGeneratedSimulation(generateSimulation(category, difficulty))}>Generate New Simulation</button>
        </Panel>
        <Panel>
          <SectionTitle icon={ClipboardList} title="Ethics Center" subtitle="Searchable ethics topics, case studies, decision frameworks, and an AI ethics coach." />
          <EthicsCenter />
        </Panel>
      </section>

      <section className="grid gap-6 xl:grid-cols-2">
        <Panel>
          <SectionTitle icon={Briefcase} title="Career Development" subtitle="Professional pathways, supervision, and interview preparation." />
          <CareerDevelopment />
        </Panel>
        <Panel>
          <SectionTitle icon={CalendarCheck} title="CE Tracker" subtitle="Track completed trainings, certificates, goals, and growth reports locally for this session." />
          <div className="mt-5 grid gap-3 md:grid-cols-[1.3fr_0.5fr]">
            <input className="focus-ring rounded-md border border-clinical-line px-3 py-2.5 text-sm" placeholder="Training title" value={trainingTitle} onChange={(event) => setTrainingTitle(event.target.value)} />
            <input className="focus-ring rounded-md border border-clinical-line px-3 py-2.5 text-sm" type="number" min="0.25" step="0.25" value={trainingHours} onChange={(event) => setTrainingHours(event.target.value)} />
            <input className="focus-ring rounded-md border border-clinical-line px-3 py-2.5 text-sm md:col-span-2" placeholder="Certificate/reference note" value={certificate} onChange={(event) => setCertificate(event.target.value)} />
            <button type="button" className="focus-ring rounded-md bg-purple-700 px-4 py-3 text-sm font-semibold text-white hover:bg-purple-800 md:col-span-2" onClick={addTraining}>Add Training</button>
          </div>
          <div className="mt-5 space-y-2">
            {trainings.map((training) => (
              <div key={training.id} className="rounded-md bg-clinical-gray p-3 text-sm">
                <span className="font-bold text-navy-900">{training.title}</span>
                <span className="ml-2 text-clinical-ink/70">{training.hours} hr</span>
                <span className="mt-1 block text-clinical-ink/60">{training.certificate}</span>
              </div>
            ))}
          </div>
          <p className="mt-4 rounded-md bg-purple-50 p-3 text-sm font-semibold text-purple-950">Professional growth report: {ceHours.toFixed(2)} hours logged toward a 20-hour sample goal.</p>
        </Panel>
      </section>


    </div>
  );
}

function ModuleGrid() {
  const modules = [
    ["Knowledge Hub", "Ethics, school social work, child welfare, trauma, ADHD, autism, methods, documentation, IDEA, FERPA, and IEP process."],
    ["Practice Questions", "Multiple choice, select all, case studies, ethics scenarios, clinical judgment, school, child welfare, and IIC items."],
    ["Clinical Simulation Lab", "Decision-making exercises, ethics dilemmas, crisis response, school-based cases, and early childhood cases."],
    ["Theory Library", "Systems, ecological, strengths, CBT, DBT, solution-focused, task-centered, and motivational interviewing."],
    ["Ethics Center", "Searchable topics, ethics coach, case studies, and decision-making frameworks."],
    ["Career Development", "LSW, LCSW, school social work, supervision, and interview preparation."],
    ["CE Tracker", "Completed trainings, certificates, learning goals, and growth reports."],
    ["AI PD Coach", "Explain theories, generate study guides, create flashcards, and recommend learning pathways."]
  ];
  return (
    <section className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
      {modules.map(([title, description]) => (
        <article key={title} className="rounded-md border border-clinical-line bg-white p-5 shadow-soft">
          <h3 className="text-base font-black text-navy-900">{title}</h3>
          <p className="mt-2 text-sm leading-6 text-clinical-ink/65">{description}</p>
        </article>
      ))}
    </section>
  );
}

function detectCoachTopic(input: string, fallback: Category) {
  const topics = ["ADHD", "Anxiety", "Autism", "Behavior", "Attendance", "School Refusal", "Executive Functioning", "Trauma", "Bullying", "Emotional Regulation", "Social Skills"];
  return topics.find((topic) => input.toLowerCase().includes(topic.toLowerCase())) ?? fallback;
}

function generateEliteCoachSections({
  topic,
  prompt,
  category,
  difficulty,
  professionalDevelopmentMode,
  caseCoachingMode,
  gradeBand,
  concern,
  schoolConcerns,
  familyConcerns
}: {
  topic: string;
  prompt: string;
  category: Category;
  difficulty: Difficulty;
  professionalDevelopmentMode: boolean;
  caseCoachingMode: boolean;
  gradeBand: string;
  concern: string;
  schoolConcerns: string;
  familyConcerns: string;
}): CoachSection[] {
  const focus = concern || topic;
  const evidenceTags = evidenceTagsFor(focus);
  const schoolLens = caseCoachingMode
    ? `Case coaching lens: grade band is ${gradeBand}; concern is ${focus || "not specified"}; school concerns include ${schoolConcerns || "not yet specified"}; family concerns include ${familyConcerns || "not yet specified"}. Keep this de-identified and convert details into questions, hypotheses, and next steps rather than conclusions.`
    : `Consultation lens: use the user's question, "${prompt || `Provide guidance on ${topic}.`}", as a professional development prompt rather than a client record.`;

  const sections: CoachSection[] = [
    {
      title: "Executive Summary",
      body: [
        `Key takeaway: ${focus} should be approached as a school functioning question, not simply a behavior or symptom label. The strongest response blends ecological assessment, family-school collaboration, MTSS supports, classroom strategies, and careful progress monitoring.`,
        `Why it matters: when professionals jump too quickly to a single explanation, they can miss attendance patterns, skill deficits, environmental mismatch, executive functioning barriers, trauma exposure, communication differences, family stressors, or school climate factors.`,
        `Primary recommendation: start with de-identified data, define the observable concern, identify strengths and protective factors, match supports by tier, and document next steps in approved systems outside AdaptSW. ${schoolLens}`
      ]
    },
    {
      title: "Professional Explanation",
      body: [
        `${focus} often shows up in schools through attendance, engagement, peer relationships, task completion, emotional regulation, classroom behavior, help-seeking, and adult-student communication. A veteran social work lens asks, "What is the student trying to manage, avoid, communicate, access, or solve?"`,
        `The theory base is ecological and systems-oriented: student functioning is shaped by person-in-environment fit, developmental expectations, family stressors, school routines, relationships, culture, disability considerations, and access to supports. Educationally, the question is how the concern affects learning, participation, safety, relationships, and independence.`,
        `Professional development note: for ${difficulty.toLowerCase()} learners, explain both the "what" and the "why." Strong practice is not just choosing a strategy; it is knowing what data would confirm the strategy is needed and what data would tell you to change course.`
      ]
    },
    {
      title: "Evidence-Based Practices",
      body: [
        `Evidence-informed practice generally supports multi-component interventions: explicit skill instruction, predictable routines, reinforcement of replacement behaviors, family engagement, environmental adjustments, progress monitoring, and escalation pathways for risk or impairment.`,
        `Why these interventions work: they reduce ambiguity, increase practice opportunities, teach missing skills, strengthen adult consistency, and create feedback loops. For ${focus}, intervention effectiveness often depends on whether adults are addressing the function or barrier beneath the visible concern.`,
        `Strengths and limitations: screeners, observations, and rating scales can guide thinking, but they do not replace professional judgment. Interventions should be culturally responsive, developmentally appropriate, feasible for staff, and reviewed with data. Evidence-Informed Resource tags: ${evidenceTags.join(", ")}.`
      ]
    },
    {
      title: "School Social Work Perspective",
      body: [
        `Use a family systems and ecological approach. Ask what routines, stressors, transportation issues, housing or food insecurity, caregiver capacity, sleep, medical needs, peer conflict, culture, and community supports may be shaping the school concern.`,
        `Home-school collaboration should be practical and non-blaming. Families often need clear language, predictable communication, and small next steps rather than a long list of recommendations. Identify what is already working at home and school before adding new demands.`,
        `Attendance factors, social/emotional functioning, peer belonging, adult connection, and community influences should be reviewed together. The goal is to build capacity around the student, not to locate the problem inside the student alone.`
      ]
    },
    {
      title: "CST Perspective",
      body: [
        `Data considerations: define the concern in observable terms; review attendance, grades, discipline, nurse visits, work completion, intervention history, rating scales when appropriate, family/teacher input, and direct observations across settings.`,
        `Observation considerations: look for antecedents, transitions, task difficulty, adult prompts, peer context, sensory or environmental load, escape/avoidance patterns, reinforcement patterns, and times when the student is more successful.`,
        `Evaluation considerations: the CST may consider whether additional data are needed, whether concerns are educationally relevant, and whether interventions have been implemented with fidelity. Eligibility considerations belong to the team using required procedures; AdaptSW should never determine eligibility. Parent and teacher concerns should be documented neutrally and explored as data sources, not conclusions.`
      ]
    },
    {
      title: "MTSS Framework",
      body: [
        `Tier 1: strengthen universal routines, explicit expectations, SEL instruction, positive adult connection, predictable transitions, classroom regulation tools, culturally responsive communication, and schoolwide reinforcement.`,
        `Tier 2: add targeted small-group or check-in supports, brief skills instruction, attendance/problem-solving meetings, structured home-school communication, coping practice, executive functioning routines, and short-cycle progress monitoring.`,
        `Tier 3: use individualized planning, FBA/BIP when behavior function is unclear, safety planning when risk is present, wraparound/community referrals when needs extend beyond school supports, and coordinated team review with supervision and district procedures.`
      ]
    },
    {
      title: "Intervention Recommendations",
      body: [
        `School interventions: create a predictable support plan with one primary goal, one adult connection, one data source, and one review date. Avoid overwhelming the student or staff with too many strategies at once.`,
        `Counseling interventions: teach emotional labeling, coping rehearsal, problem-solving, self-advocacy, help-seeking scripts, perspective-taking, and reflection on what worked. Match intervention intensity to need and developmental level.`,
        `Classroom and behavioral interventions: use clear cues, pre-correction, choice, task chunking, reinforcement of replacement skills, private prompts, calm reset routines, and consistent follow-through. Family interventions: share simple routines, language scripts, and resource pathways without blame.`
      ]
    },
    {
      title: "Accommodation Recommendations",
      body: [
        `Classroom accommodations: predictable agenda, visual directions, private check-ins, alternate response options, reduced public performance pressure, breaks with return routine, and access to a calm space when appropriate.`,
        `Organizational and executive functioning supports: planner routine, materials checklist, chunked assignments, time estimates, model/example, first-then structure, and end-of-class check-out.`,
        `Behavioral and testing supports: pre-correction, nonverbal cueing, reinforcement plan, movement breaks, extended time when justified by need, separate setting when appropriate, and reduced-distraction environment. Use team-approved processes for formal accommodations.`
      ]
    },
    {
      title: "Practical Examples by Grade Band",
      body: [
        `Preschool: use visuals, short routines, play-based practice, safe hands/body language, caregiver-friendly routines, and immediate reinforcement. Keep language concrete: "First clean up, then blocks."`,
        `Elementary: use social stories, coping menus, problem-solving posters, small-group practice, classroom break cards, teacher scripts, and parent handouts that model consistent language.`,
        `Middle School: use collaborative problem-solving, goal tracking, attendance reflection, self-advocacy scripts, executive functioning planners, and peer conflict repair plans.`,
        `High School: use mature planning tools, transition goals, self-monitoring, meeting scripts, career or graduation relevance, privacy-respecting check-ins, and community referral pathways when needed.`
      ]
    },
    {
      title: "Sample Scripts",
      body: [
        `Parent script: "We are trying to understand what helps and what gets in the way. We are not looking to blame anyone. What do you notice at home, and what has helped even a little?"`,
        `Teacher script: "Let's define what we can observe, when it happens, and what the student may need instead. What is one support you can use consistently for two weeks?"`,
        `Student script: "I want to understand what school feels like from your side. What part is hardest, what helps, and what is one small step that would feel possible this week?"`,
        `Meeting script: "The team is reviewing strengths, concerns, data, interventions tried, and next steps. We are not making assumptions from one data point, and we will identify what information is still needed."`
      ]
    },
    {
      title: "Common Mistakes",
      body: [
        `What professionals often get wrong: treating ${focus} as willful noncompliance before assessing skill, context, anxiety, trauma, executive functioning, communication, attendance barriers, and reinforcement patterns.`,
        `Another common mistake is recommending too many interventions at once. A plan with ten supports and no progress-monitoring routine is less useful than a focused plan with two supports implemented consistently.`,
        `Professionals also sometimes skip family voice, overlook cultural context, or document conclusions without enough observable data. Strong practice separates facts, hypotheses, interventions, and team decisions.`
      ]
    },
    {
      title: "Red Flags",
      body: [
        `Consider additional support when there is suicidal ideation, self-harm, threats, abuse/neglect concern, severe withdrawal, rapid decline, escalating aggression, panic-like symptoms, significant school refusal, suspected psychosis, substance-related risk, or caregiver report of serious safety concerns.`,
        `Also escalate when interventions are implemented with fidelity and the student is not improving, when impairment occurs across settings, when family stressors exceed school-only supports, or when staff cannot safely maintain the current plan.`,
        `Follow district crisis, threat assessment, mandated reporting, and emergency procedures immediately when risk indicators are present.`
      ]
    },
    {
      title: "Progress Monitoring",
      body: [
        `Collect data that matches the concern: attendance rate, tardies, nurse visits, assignment completion, frequency/duration/intensity of behavior, coping skill use, peer conflict incidents, help-seeking, rating scales, or goal progress.`,
        `Frequency: review Tier 1/2 supports every two to four weeks when feasible; Tier 3 or safety-related concerns may require more frequent check-ins. Use short cycles so the team can adjust quickly.`,
        `Success looks like improved functioning, reduced intensity or frequency of concern, increased replacement skills, better participation, improved attendance/engagement, and evidence that adults can implement the support plan consistently.`
      ]
    },
    {
      title: "Related AdaptSW Tools",
      body: [
        `Recommended posters: Anger Thermometer, Coping Skills Menu, Safe Hands, Feelings Are Okay, Attendance Matters, Growth Mindset, and Problem Solving Steps.`,
        `Recommended worksheets and handouts: Emotional Regulation Reflection, Homework Planner, Social Skills Reflection, Attendance Motivation Map, Parent Flyers, and Teacher Strategy Guides.`,
        `Recommended modules: Intervention Playbooks, Accommodation Bank, Goal Bank, Community Resources, State Resource Center, Clinical Assessment Center, FBA, BIP, Present Levels, and Progress Monitoring.`
      ]
    },
    {
      title: "Further Learning",
      body: [
        `Key concepts: ecological perspective, function of behavior, replacement skills, trauma-informed practice, PBIS, SEL, MTSS, family systems, executive functioning, and progress monitoring.`,
        `Suggested follow-up questions: "What data should I collect first?", "What Tier 2 support fits this concern?", "How would I explain this to a parent?", "What accommodations are reasonable?", and "When should the team consider additional evaluation?"`,
        professionalDevelopmentMode ? `Workshop add-on: learning objectives include explaining ${focus}, applying MTSS, selecting interventions, practicing scripts, identifying red flags, and designing a progress-monitoring plan. Reflection questions: What assumptions might I be making? What data would change my mind? What support is most feasible tomorrow? Action steps: choose one resource, one intervention, one data source, and one review date.` : `To turn this into a full training, enable Professional Development Mode and generate a workshop-style guide with objectives, case examples, reflection questions, and action steps.`
      ]
    }
  ];

  if (caseCoachingMode) {
    sections.splice(1, 0, {
      title: "Coach Me Through This Case",
      body: [
        `Questions to ask: What does the concern look like on a better day? When is it most likely and least likely? What has already helped? What does the family think is driving it? What does the teacher need most from the support team?`,
        `Data to gather: attendance and tardy patterns, task completion, grades, peer incidents, direct observation, intervention history, family input, teacher input, student voice, and any safety or crisis indicators.`,
        `Working hypotheses: the concern may reflect skill deficit, performance deficit, avoidance, anxiety, unmet sensory or regulation need, peer stress, family barrier, academic mismatch, reinforcement pattern, or a combination. Treat hypotheses as testable, not final.`
      ]
    });
  }

  return sections;
}

function evidenceTagsFor(topic: string) {
  const tags = ["PBIS", "CASEL", "IRIS Center", "National Center on Intensive Intervention"];
  if (topic.toLowerCase().includes("trauma") || topic.toLowerCase().includes("crisis")) tags.push("SAMHSA", "CDC");
  if (topic.toLowerCase().includes("adhd") || topic.toLowerCase().includes("executive")) tags.push("Understood.org", "Child Mind Institute");
  if (topic.toLowerCase().includes("attendance") || topic.toLowerCase().includes("school refusal")) tags.push("NJDOE");
  return tags;
}

function formatCoachSections(sections: CoachSection[]) {
  return sections.map((section) => `${section.title}\n\n${section.body.join("\n\n")}`).join("\n\n---\n\n");
}

function buildExportSections(sections: CoachSection[]): CoachSection[] {
  const find = (...terms: string[]) => sections.filter((section) => terms.some((term) => section.title.toLowerCase().includes(term.toLowerCase()))).flatMap((section) => section.body);
  const fallback = (items: string[], message: string) => items.length ? items : [message];
  return [
    { title: "Overview", body: fallback(find("executive summary", "professional explanation"), "Review the complete professional guidance response.") },
    { title: "Research Summary", body: fallback(find("evidence-based practices", "further learning"), "Use evidence-informed practice, official guidance, and professional judgment.") },
    { title: "Evidence-Based Practices", body: fallback(find("evidence-based practices", "mtss framework"), "Match intervention intensity to need and monitor implementation.") },
    { title: "Step-by-Step Implementation", body: fallback(find("intervention recommendations", "mtss framework", "coach me through"), "Define the concern, choose a focused strategy, implement consistently, and review data.") },
    { title: "Examples", body: fallback(find("practical examples", "sample scripts"), "Adapt examples to developmental level, setting, and local procedure.") },
    { title: "Parent Strategies", body: fallback(find("school social work perspective", "sample scripts"), "Use practical, non-blaming communication and small achievable next steps.") },
    { title: "School Strategies", body: fallback(find("school social work perspective", "cst perspective", "accommodation recommendations"), "Coordinate feasible classroom, team, and progress-monitoring supports.") },
    { title: "Clinical Strategies", body: fallback(find("intervention recommendations", "red flags"), "Use supervision, scope-of-practice guidance, and crisis procedures when risk is present.") },
    { title: "Progress Monitoring", body: fallback(find("progress monitoring"), "Select one observable outcome, establish a baseline, and review change over time.") },
    { title: "References", body: fallback(find("evidence-based practices", "related adaptsw tools", "further learning"), "Verify sources and requirements through official publishers and agencies.") }
  ];
}

function friendlyHeading(title: string, audience: PdCoachAudience) {
  if (audience === "Parent-friendly") return title.replace("Professional", "Practical").replace("CST", "School Team");
  if (audience === "Teacher-friendly") return title.replace("Clinical", "Student Support");
  if (audience === "Student-friendly") return title.replace("Executive Summary", "The Big Idea").replace("Professional Explanation", "What This Means").replace("Intervention Recommendations", "Steps You Can Try");
  return title;
}

function friendlyLanguage(value: string, audience: PdCoachAudience) {
  const shared = value
    .replaceAll("utilize", "use")
    .replaceAll("implementation", "putting the plan into action")
    .replaceAll("intervention", "support strategy")
    .replaceAll("impairment", "difficulty with daily functioning")
    .replaceAll("antecedents", "what happens before")
    .replaceAll("reinforcement", "positive encouragement")
    .replaceAll("progress monitoring", "checking whether the plan is helping");
  if (audience === "Parent-friendly") return shared.replaceAll("caregiver", "family member").replaceAll("the student", "your child").replaceAll("student", "child");
  if (audience === "Teacher-friendly") return shared.replaceAll("clinical judgment", "professional team judgment").replaceAll("caregiver", "family");
  if (audience === "Student-friendly") return shared.replaceAll("the student", "you").replaceAll("student", "you").replaceAll("caregiver", "trusted adult").replaceAll("professionals", "support team");
  return value;
}

function printCoachResponse(content: string) {
  const win = window.open("", "_blank", "width=900,height=1100");
  if (!win) return;
  win.document.write(`
    <html>
      <head>
        <title>Ask PD Coach Response</title>
        <style>
          body { font-family: Arial, sans-serif; color: #172033; line-height: 1.55; padding: 32px; }
          h1 { color: #0f2a4a; }
          pre { white-space: pre-wrap; font-family: Arial, sans-serif; font-size: 12px; }
        </style>
      </head>
      <body>
        <h1>Ask PD Coach Response</h1>
        <pre>${escapeHtml(content)}</pre>
      </body>
    </html>
  `);
  win.document.close();
  win.focus();
  window.setTimeout(() => win.print(), 250);
}

function Toggle({ label, checked, onChange }: { label: string; checked: boolean; onChange: (checked: boolean) => void }) {
  return (
    <label className="flex items-center justify-between gap-3 rounded-md bg-white p-3 text-sm font-semibold text-navy-900">
      <span>{label}</span>
      <input type="checkbox" checked={checked} onChange={(event) => onChange(event.target.checked)} />
    </label>
  );
}

function QuestionPanel({ questions, selectedAnswers, onAnswer, onCheckSelectAll }: { questions: PracticeQuestion[]; selectedAnswers: Record<string, number[]>; onAnswer: (question: PracticeQuestion, answerIndex: number) => void; onCheckSelectAll: (question: PracticeQuestion) => void }) {
  return (
    <div>
      <SectionTitle icon={FileQuestion} title="Practice Questions" subtitle="Original items with answers and explanations." />
      <div className="mt-5 space-y-4">
        {questions.map((question, index) => {
          const selected = selectedAnswers[question.id] ?? [];
          const scored = question.questionType !== "Select All That Apply" ? selected.length > 0 : Boolean(selectedAnswers[`${question.id}-scored`]);
          return (
            <article key={question.id} className="rounded-md border border-clinical-line bg-clinical-gray p-4">
              <p className="text-xs font-bold uppercase tracking-wide text-purple-700">{question.category} / {question.difficulty} / {question.questionType}</p>
              <h3 className="mt-2 text-base font-bold leading-6 text-navy-900">{index + 1}. {question.stem}</h3>
              <div className="mt-3 grid gap-2">
                {question.options.map((option, optionIndex) => {
                  const isCorrect = question.answerIndexes.includes(optionIndex);
                  const isSelected = selected.includes(optionIndex);
                  return (
                    <button key={option} type="button" className={`focus-ring rounded-md border px-3 py-2 text-left text-sm font-medium ${scored && isCorrect ? "border-green-300 bg-green-50 text-green-900" : scored && isSelected ? "border-red-300 bg-red-50 text-red-900" : isSelected ? "border-purple-300 bg-purple-50 text-purple-900" : "border-clinical-line bg-white text-clinical-ink hover:bg-purple-50"}`} onClick={() => onAnswer(question, optionIndex)}>
                      {String.fromCharCode(65 + optionIndex)}. {option}
                    </button>
                  );
                })}
              </div>
              {question.questionType === "Select All That Apply" && !scored ? (
                <button type="button" className="focus-ring mt-3 rounded-md bg-purple-700 px-3 py-2 text-sm font-semibold text-white hover:bg-purple-800" onClick={() => onCheckSelectAll(question)}>Check Answer</button>
              ) : null}
              {scored ? <p className="mt-3 rounded-md bg-white p-3 text-sm leading-6 text-clinical-ink/75"><span className="font-bold text-navy-900">Explanation:</span> {question.explanation}</p> : null}
            </article>
          );
        })}
      </div>
    </div>
  );
}

function FlashcardPanel({ cards }: { cards: { term: string; definition: string }[] }) {
  const [active, setActive] = useState(0);
  const card = cards[active] ?? cards[0];
  return (
    <div>
      <SectionTitle icon={Brain} title="Generated Flashcards" subtitle="Original quick-review cards for professional development." />
      <div className="mt-5 min-h-80 rounded-md border border-purple-100 bg-gradient-to-br from-purple-50 to-white p-6">
        <p className="text-xs font-bold uppercase tracking-wide text-purple-700">Flashcard {active + 1} of {cards.length}</p>
        <h3 className="mt-4 text-2xl font-black text-navy-900">{card.term}</h3>
        <p className="mt-4 text-sm leading-6 text-clinical-ink/75">{card.definition}</p>
      </div>
      <div className="mt-3 flex gap-2">
        <button type="button" className="focus-ring flex-1 rounded-md border border-clinical-line px-3 py-2 text-sm font-semibold text-navy-800 hover:bg-navy-50" onClick={() => setActive((active - 1 + cards.length) % cards.length)}>Previous</button>
        <button type="button" className="focus-ring flex-1 rounded-md bg-purple-700 px-3 py-2 text-sm font-semibold text-white hover:bg-purple-800" onClick={() => setActive((active + 1) % cards.length)}>Next</button>
      </div>
    </div>
  );
}

function SimulationPanel({ simulation }: { simulation: Simulation }) {
  return (
    <article className="mt-5 rounded-md border border-clinical-line bg-clinical-gray p-5">
      <p className="text-xs font-bold uppercase tracking-wide text-purple-700">{simulation.category} / {simulation.difficulty}</p>
      <h3 className="mt-2 text-xl font-black text-navy-900">{simulation.title}</h3>
      <p className="mt-3 text-sm leading-6 text-clinical-ink/75">{simulation.scenario}</p>
      <div className="mt-4 rounded-md bg-white p-4">
        <p className="text-sm font-bold text-navy-900">Decision points</p>
        <ul className="mt-2 space-y-1 text-sm leading-6 text-clinical-ink/70">
          {simulation.decisionPoints.map((point) => <li key={point}>- {point}</li>)}
        </ul>
      </div>
      <p className="mt-4 rounded-md bg-purple-50 p-4 text-sm leading-6 text-purple-950"><span className="font-bold">Coaching lens:</span> {simulation.coachingLens}</p>
    </article>
  );
}

function KnowledgeHub() {
  const [query, setQuery] = useState("");
  const filtered = categories.filter((item) => item.toLowerCase().includes(query.toLowerCase()));
  return (
    <div className="mt-5">
      <label className="relative block">
        <Search className="pointer-events-none absolute left-4 top-3.5 h-4 w-4 text-clinical-ink/55" />
        <input className="focus-ring w-full rounded-md border border-clinical-line py-3 pl-10 pr-3 text-sm" placeholder="Search knowledge areas..." value={query} onChange={(event) => setQuery(event.target.value)} />
      </label>
      <div className="mt-4 grid gap-3 sm:grid-cols-2">
        {filtered.map((item) => (
          <article key={item} className="rounded-md border border-clinical-line bg-clinical-gray p-4">
            <h3 className="text-sm font-black text-navy-900">{item}</h3>
            <p className="mt-2 text-sm leading-6 text-clinical-ink/70">{knowledgeSummary(item)}</p>
          </article>
        ))}
      </div>
    </div>
  );
}

function TheoryLibrary() {
  return (
    <div className="mt-5 grid gap-3">
      {theoryLibrary.map(([title, summary]) => (
        <article key={title} className="rounded-md border border-clinical-line bg-clinical-gray p-4">
          <h3 className="text-sm font-black text-navy-900">{title}</h3>
          <p className="mt-2 text-sm leading-6 text-clinical-ink/70">{summary}</p>
        </article>
      ))}
    </div>
  );
}

function EthicsCenter() {
  return (
    <div className="mt-5 grid gap-3">
      {["Identify the ethical issue.", "Clarify role, consent, privacy, and safety duties.", "Consider laws, policy, supervision, and professional values.", "Choose the least intrusive effective action.", "Document reasoning and follow-up."].map((step, index) => (
        <div key={step} className="rounded-md bg-clinical-gray p-3 text-sm leading-6 text-clinical-ink/75"><span className="font-bold text-navy-900">Step {index + 1}:</span> {step}</div>
      ))}
    </div>
  );
}

function CareerDevelopment() {
  return (
    <div className="mt-5 grid gap-3 sm:grid-cols-2">
      {[
        ["LSW guidance", "Study planning, scope awareness, supervision questions, and career readiness."],
        ["LCSW guidance", "Clinical hours planning, supervision reflection, ethics, and advanced clinical judgment."],
        ["School Social Worker resources", "IEP process, FERPA, IDEA, FBA/BIP, attendance, family engagement, and consultation."],
        ["Clinical supervision resources", "Agenda templates, reflection prompts, documentation questions, and growth goals."],
        ["Interview preparation", "Scenario practice, strengths stories, ethics responses, and role-specific questions."]
      ].map(([title, text]) => (
        <article key={title} className="rounded-md border border-clinical-line bg-clinical-gray p-4">
          <h3 className="text-sm font-black text-navy-900">{title}</h3>
          <p className="mt-2 text-sm leading-6 text-clinical-ink/70">{text}</p>
        </article>
      ))}
    </div>
  );
}

function ProgressList({ title, items, scoreboard }: { title: string; items: Category[]; scoreboard: Record<Category, { correct: number; total: number }> }) {
  return (
    <div>
      <h3 className="text-sm font-black text-navy-900">{title}</h3>
      <div className="mt-3 space-y-3">
        {items.map((item) => {
          const score = scoreboard[item];
          const rate = score.total ? Math.round((score.correct / score.total) * 100) : 0;
          return (
            <div key={item}>
              <div className="flex justify-between text-xs font-bold text-clinical-ink/75"><span>{item}</span><span>{rate}%</span></div>
              <div className="mt-1 h-2 rounded-full bg-slate-100"><div className="h-2 rounded-full bg-purple-700" style={{ width: `${rate}%` }} /></div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

function Panel({ children }: { children: React.ReactNode }) {
  return <section className="rounded-md border border-clinical-line bg-white p-5 shadow-soft">{children}</section>;
}

function Metric({ icon: Icon, label, value }: { icon: typeof Brain; label: string; value: string }) {
  return (
    <article className="rounded-md border border-clinical-line bg-white p-5 shadow-soft">
      <Icon className="h-5 w-5 text-purple-700" />
      <p className="mt-4 text-2xl font-black text-navy-900">{value}</p>
      <p className="mt-1 text-xs font-semibold uppercase tracking-wide text-clinical-ink/60">{label}</p>
    </article>
  );
}

function SectionTitle({ icon: Icon, title, subtitle }: { icon: typeof Brain; title: string; subtitle: string }) {
  return (
    <div className="flex items-start gap-3">
      <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-md bg-purple-50 text-purple-700"><Icon className="h-5 w-5" /></span>
      <div>
        <h2 className="text-lg font-black text-navy-900">{title}</h2>
        <p className="mt-1 text-sm text-clinical-ink/65">{subtitle}</p>
      </div>
    </div>
  );
}

function Select({ label, value, onChange, options }: { label: string; value: string; onChange: (value: string) => void; options: string[] }) {
  return (
    <label className="block">
      <span className="text-sm font-semibold text-clinical-ink">{label}</span>
      <select className="focus-ring mt-2 w-full rounded-md border border-clinical-line px-3 py-2.5 text-sm" value={value} onChange={(event) => onChange(event.target.value)}>
        {options.map((option) => <option key={option}>{option}</option>)}
      </select>
    </label>
  );
}

function buildStarterQuestionBank() {
  const bank: PracticeQuestion[] = [];
  categories.forEach((category) => {
    difficulties.forEach((difficulty) => {
      questionTypes.forEach((questionType) => {
        scenarioFrames[category].forEach((frame) => {
          focusSkills.forEach((skill) => bank.push(makeQuestion(category, difficulty, questionType, frame, skill, bank.length)));
        });
      });
    });
  });
  return bank;
}

function generateQuestions(category: Category, difficulty: Difficulty, questionType: QuestionType, count: number) {
  const pool = starterQuestionBank.filter((item) => item.category === category && item.difficulty === difficulty && item.questionType === questionType);
  return Array.from({ length: count }, (_, index) => ({
    ...pool[index % pool.length],
    id: `${category}-${difficulty}-${questionType}-${Date.now()}-${index}`
  }));
}

function makeQuestion(category: Category, difficulty: Difficulty, questionType: QuestionType, frame: string, skill: string, index: number): PracticeQuestion {
  const firstAction = firstActionFor(category, skill);
  const selectAll = questionType === "Select All That Apply";
  return {
    id: `starter-${index}`,
    category,
    difficulty,
    questionType,
    stem: selectAll ? `In a ${frame}, select all actions that support ${skill}.` : `In a ${frame}, which response best demonstrates ${difficulty.toLowerCase()}-level ${skill} practice?`,
    options: [
      firstAction,
      "Protect privacy and document only relevant professional information.",
      "Move directly to a fixed plan before gathering context.",
      "Ignore consultation, policy, and supervision because the situation is complex."
    ],
    answerIndexes: selectAll ? [0, 1] : [0],
    explanation: `This original item emphasizes ${skill} in ${category.toLowerCase()} practice. Strong professional judgment usually sequences safety, context, consent, collaboration, supervision, and documentation as appropriate.`
  };
}

function firstActionFor(category: Category, skill: string) {
  if (skill === "safety") return "Clarify immediate safety, risk, protective factors, and required next steps.";
  if (skill === "engagement") return "Use respectful engagement, validation, and collaborative agenda-setting.";
  if (skill === "assessment") return "Gather relevant context, strengths, needs, risks, and functioning before selecting an intervention.";
  if (skill === "documentation") return "Document objective facts, decisions, consultation, and follow-up in the approved professional record.";
  if (skill === "consultation") return "Seek appropriate supervision or consultation while protecting privacy.";
  if (skill === "cultural humility") return "Ask about meaning, context, preferences, and barriers without assuming.";
  if (skill === "strengths-based planning") return "Identify protective factors and use them to shape practical next steps.";
  if (skill === "goal setting") return "Create a measurable, collaborative goal tied to the presenting need.";
  if (skill === "collaboration") return "Coordinate roles, communication, and responsibilities with relevant supports.";
  if (category === "FERPA") return "Use educational-record privacy rules and school procedures before sharing information.";
  if (category === "IDEA" || category === "IEP Process") return "Use team process, parent participation, data review, and procedural safeguards.";
  return "Choose a proportionate next step that fits the setting, goal, risk level, and available supports.";
}

function generateFlashcards(category: Category, difficulty: Difficulty) {
  return focusSkills.slice(0, 8).map((skill) => ({
    term: `${category}: ${titleCase(skill)}`,
    definition: `${difficulty} review: ${firstActionFor(category, skill)} Connect this skill to ethics, culture, safety, documentation, and professional role boundaries.`
  }));
}

function generateSimulation(category: Category, difficulty: Difficulty): Simulation {
  const frame = scenarioFrames[category][Math.floor(Math.random() * scenarioFrames[category].length)];
  return {
    title: `${category} Simulation: ${titleCase(frame)}`,
    category,
    difficulty,
    scenario: `A social worker is responding to a ${frame}. The scenario includes incomplete information, competing priorities, and a need for sound professional judgment without identifying case details.`,
    decisionPoints: ["What should be assessed first?", "What ethics, privacy, or safety issues apply?", "What consultation or collaboration is needed?", "What should be documented?", "What follow-up would show professional accountability?"],
    coachingLens: `Use ${difficulty.toLowerCase()} reasoning: sequence safety, engagement, context, ethics, cultural humility, intervention fit, documentation, and follow-up.`
  };
}

function framesFor(category: Category) {
  if (category === "Ethics") return ["confidentiality concern during consultation", "boundary question", "informed consent issue", "supervision need", "ethical documentation dilemma"];
  if (category === "School Social Work") return ["attendance barrier", "peer conflict", "classroom dysregulation", "family-school communication challenge", "CST consultation request"];
  if (category === "Child Welfare") return ["home visit safety review", "caregiver engagement challenge", "conflicting collateral information", "permanency planning discussion", "risk and protective factor review"];
  if (category === "IIC") return ["home-based service engagement concern", "caregiver-youth conflict", "provider coordination issue", "crisis planning need", "treatment goal review"];
  if (category === "Trauma") return ["trauma-informed response", "triggered behavior pattern", "stabilization need", "choice and control concern", "avoidance pattern"];
  if (category === "FBA/BIP") return ["behavior hypothesis review", "replacement skill planning", "antecedent pattern", "reinforcement plan", "progress monitoring question"];
  if (category === "IDEA" || category === "IEP Process") return ["referral discussion", "evaluation planning meeting", "eligibility review", "annual review", "reevaluation planning"];
  if (category === "FERPA") return ["education record request", "team information sharing question", "parent access concern", "school communication decision", "privacy documentation issue"];
  return [`${category.toLowerCase()} practice question`, `${category.toLowerCase()} intervention planning`, `${category.toLowerCase()} consultation`, `${category.toLowerCase()} skill-building`, `${category.toLowerCase()} progress review`];
}

function knowledgeSummary(category: Category) {
  if (category === "ADHD") return "Focus on executive functioning, attention, organization, task initiation, reinforcement, and environmental supports.";
  if (category === "Autism") return "Use neurodiversity-affirming supports, predictable routines, communication access, sensory awareness, and transition planning.";
  if (category === "CBT") return "Teach links among thoughts, feelings, behaviors, coping strategies, and practice tasks.";
  if (category === "DBT") return "Build mindfulness, emotion regulation, distress tolerance, and interpersonal effectiveness skills.";
  if (category === "FBA/BIP") return "Define observable behavior, identify patterns and function, teach replacement skills, and monitor response.";
  if (category === "IDEA") return "Understand special education referral, evaluation, eligibility, IEP development, parent participation, and procedural protections.";
  if (category === "FERPA") return "Protect education records and follow school procedures for access, sharing, and documentation.";
  return `${category} learning focuses on ethical, culturally responsive, strengths-based, and well-documented social work practice.`;
}

function emptyScoreboard() {
  return categories.reduce<Record<Category, { correct: number; total: number }>>((scores, category) => {
    scores[category] = { correct: 0, total: 0 };
    return scores;
  }, {} as Record<Category, { correct: number; total: number }>);
}

function rankedCategories(scoreboard: Record<Category, { correct: number; total: number }>, direction: "asc" | "desc") {
  return [...categories].sort((a, b) => {
    const aRate = scoreboard[a].total ? scoreboard[a].correct / scoreboard[a].total : 0;
    const bRate = scoreboard[b].total ? scoreboard[b].correct / scoreboard[b].total : 0;
    return direction === "asc" ? aRate - bRate : bRate - aRate;
  });
}

function sameAnswers(a: number[], b: number[]) {
  return a.length === b.length && [...a].sort().every((value, index) => value === [...b].sort()[index]);
}

function titleCase(value: string) {
  return value.replace(/\b\w/g, (letter) => letter.toUpperCase());
}

function escapeHtml(value: string) {
  return value.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
}
