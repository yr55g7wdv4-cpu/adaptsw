"use client";

import Link from "next/link";
import { ArrowRight, BookOpen, Brain, ClipboardList, FileQuestion, GraduationCap, Scale, School, Search, Sparkles } from "lucide-react";
import { useMemo, useState } from "react";

type EthicsTopic = {
  title: string;
  summary: string;
  practiceLens: string[];
};

type Theory = {
  title: string;
  use: string;
  concepts: string[];
};

type CaseStudy = {
  title: string;
  scenario: string;
  prompts: string[];
  discussion: string;
};

type PracticeQuestion = {
  category: string;
  stem: string;
  options: string[];
  answer: number;
  explanation: string;
};

const disclaimer = "AdaptSW is not affiliated with or endorsed by NASW. Educational summaries are provided for informational purposes and are not a substitute for official NASW publications.";

const ethicsTopics: EthicsTopic[] = [
  {
    title: "Confidentiality and Privacy",
    summary: "Social workers protect private information and share only what is necessary, permitted, and connected to a legitimate professional purpose.",
    practiceLens: ["Clarify limits of confidentiality at the start of services.", "Avoid unnecessary details when consulting or documenting.", "Use approved procedures when safety, law, or consent requires disclosure."]
  },
  {
    title: "Informed Consent",
    summary: "People should understand the purpose, benefits, risks, limits, alternatives, and voluntary nature of services whenever possible.",
    practiceLens: ["Use clear language.", "Revisit consent when services change.", "Explain mandated limits and role boundaries."]
  },
  {
    title: "Competence and Supervision",
    summary: "Ethical practice includes working within one's training, seeking consultation, and referring or collaborating when needs exceed current competence.",
    practiceLens: ["Name the area needing consultation.", "Document supervision guidance in approved systems.", "Avoid practicing beyond skill level without support."]
  },
  {
    title: "Boundaries and Dual Relationships",
    summary: "Professional boundaries protect service users, reduce role confusion, and support sound judgment.",
    practiceLens: ["Consider power differences.", "Avoid relationships that could impair objectivity.", "Seek supervision before boundary concerns grow."]
  },
  {
    title: "Self-Determination",
    summary: "Social workers support informed choice while also attending to safety, law, policy, and serious foreseeable harm.",
    practiceLens: ["Identify the person's goals.", "Offer options without coercion.", "Balance autonomy with required safety steps."]
  },
  {
    title: "Cultural Humility",
    summary: "Cultural humility is an ongoing commitment to curiosity, self-reflection, power awareness, and respect for lived experience.",
    practiceLens: ["Ask rather than assume.", "Consider structural barriers.", "Reflect on personal bias and institutional power."]
  }
];

const theories: Theory[] = [
  { title: "Ecological Systems Theory", use: "Useful for school and community practice because it examines how people function within interacting systems.", concepts: ["Person-in-environment", "Family/school/community systems", "Policy and culture", "Fit between needs and supports"] },
  { title: "Strengths Perspective", use: "Centers capacities, resilience, resources, and goals rather than defining people only by problems.", concepts: ["Protective factors", "Client-defined goals", "Resource mapping", "Hope and agency"] },
  { title: "Cognitive Behavioral Theory", use: "Helps connect thoughts, emotions, behaviors, coping skills, and practice tasks.", concepts: ["Cognitive patterns", "Behavioral rehearsal", "Skill generalization", "Measurable goals"] },
  { title: "Attachment Theory", use: "Supports understanding of relationships, regulation, trust, and help-seeking patterns.", concepts: ["Caregiver relationships", "Internal working models", "Co-regulation", "Relational safety"] },
  { title: "Trauma-Informed Practice", use: "Frames behavior through safety, choice, collaboration, empowerment, and awareness of trauma impact.", concepts: ["Safety", "Predictability", "Choice", "Avoiding re-traumatization"] },
  { title: "Systems Theory", use: "Looks at patterns, roles, feedback loops, and how one part of a system affects another.", concepts: ["Homeostasis", "Boundaries", "Communication patterns", "System-level intervention"] }
];

const caseStudies: CaseStudy[] = [
  {
    title: "Confidentiality in a Team Meeting",
    scenario: "A school team asks for details about a family stressor that is not directly needed for planning supports.",
    prompts: ["What information is necessary for educational planning?", "How can the social worker protect privacy while supporting the team?", "What should be documented in district-approved records?"],
    discussion: "A strong response shares only relevant functional information, avoids unnecessary private details, and redirects the team toward supports, safety, and educational impact."
  },
  {
    title: "Competence and Referral",
    scenario: "A worker is asked to provide a specialized intervention they have not been trained to deliver.",
    prompts: ["What consultation is needed?", "What referral or collaboration options exist?", "How can the worker avoid abandoning the service user?"],
    discussion: "The worker should seek supervision, clarify role limits, and connect the person to appropriate support while maintaining professional responsibility."
  },
  {
    title: "Self-Determination and Safety",
    scenario: "A person chooses a plan the worker worries may increase risk, but there is no immediate emergency.",
    prompts: ["What is the difference between disagreement and imminent danger?", "How can options be explained without coercion?", "When is supervision needed?"],
    discussion: "Ethical practice supports autonomy, explores risks and alternatives, documents reasoning, and seeks consultation when safety or legal duties are unclear."
  }
];

const questions: PracticeQuestion[] = [
  {
    category: "Ethics",
    stem: "A social worker needs to consult about a complex situation. What is the BEST way to protect confidentiality?",
    options: ["Share all details so the consultant understands", "Use only information necessary for consultation and remove identifying details", "Avoid consultation entirely", "Ask a friend outside the profession"],
    answer: 1,
    explanation: "Consultation should protect privacy by limiting details to what is necessary and avoiding identifiable information whenever possible."
  },
  {
    category: "Values",
    stem: "A person makes a choice the worker would not personally choose. There is no immediate danger. What value is most relevant?",
    options: ["Self-determination", "Punishment", "Worker preference", "Research design"],
    answer: 0,
    explanation: "Self-determination supports informed choice unless safety, law, or serious foreseeable harm requires a different action."
  },
  {
    category: "School Social Work",
    stem: "A teacher asks for practical help with repeated classroom dysregulation. What is the most useful first school social work step?",
    options: ["Assume the cause", "Gather context, strengths, triggers, supports tried, and safety concerns", "Write a diagnosis", "Ignore classroom data"],
    answer: 1,
    explanation: "School social work planning starts with context, strengths, patterns, supports tried, and safety before recommending interventions."
  }
];

const schoolResources = [
  { href: "/resource-recommender", title: "What Should I Use?", description: "Match de-identified school concerns to tools, interventions, and resources." },
  { href: "/intervention-engine", title: "Intervention Engine", description: "Build school support ideas from concerns, strengths, setting, and severity." },
  { href: "/cst-thinking-assistant", title: "CST Thinking Assistant", description: "Organize referral questions, data needs, interviews, and observations." },
  { href: "/toolkit-library", title: "Toolkit Library", description: "Print posters, worksheets, parent flyers, and classroom supports." },
  { href: "/professional-development-center", title: "Professional Development Center", description: "Practice questions, flashcards, simulations, CE tracking, and AI coaching." }
];

export function SocialWorkKnowledgeCenter() {
  const [query, setQuery] = useState("");
  const [selectedQuestion, setSelectedQuestion] = useState<Record<number, number>>({});

  const filteredTheories = useMemo(() => {
    const search = query.trim().toLowerCase();
    if (!search) return theories;
    return theories.filter((item) => `${item.title} ${item.use} ${item.concepts.join(" ")}`.toLowerCase().includes(search));
  }, [query]);

  return (
    <div className="space-y-8">
      <section className="overflow-hidden rounded-md border border-clinical-line bg-white shadow-soft">
        <div className="grid gap-6 p-6 lg:grid-cols-[1fr_0.85fr] lg:p-8">
          <div>
            <p className="text-sm font-semibold uppercase tracking-wide text-purple-700">Professional learning hub</p>
            <h2 className="mt-2 max-w-3xl text-4xl font-black tracking-tight text-navy-900">Social Work Knowledge Center</h2>
            <p className="mt-4 max-w-3xl text-sm leading-6 text-clinical-ink/75">
              Explore ethics concepts, social work theories, case studies, practice questions, school social work resources, and professional development connections without entering PHI or PII.
            </p>
          </div>
          <div className="rounded-md border border-amber-200 bg-amber-50 p-4 text-sm font-medium leading-6 text-amber-950">
            {disclaimer}
          </div>
        </div>
      </section>

      <section className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
        <FeatureCard icon={Scale} title="Ethics Explorer" text="Original summaries of common ethical concepts with practical reflection prompts." />
        <FeatureCard icon={BookOpen} title="Theory Library" text="Plain-language theory summaries for practice, study, and supervision discussion." />
        <FeatureCard icon={FileQuestion} title="Case Studies" text="Educational scenarios with prompts for ethical reasoning and school practice." />
        <FeatureCard icon={GraduationCap} title="Professional Development Integration" text="Connect knowledge review with practice questions, flashcards, simulations, and study planning." />
      </section>

      <section className="rounded-md border border-clinical-line bg-white p-5 shadow-soft">
        <SectionTitle icon={Scale} title="Ethics Explorer" subtitle="NASW-informed educational summaries written in original AdaptSW language." />
        <div className="mt-5 grid gap-4 md:grid-cols-2 xl:grid-cols-3">
          {ethicsTopics.map((topic) => (
            <article key={topic.title} className="rounded-md border border-clinical-line bg-clinical-gray p-4">
              <h3 className="text-base font-black text-navy-900">{topic.title}</h3>
              <p className="mt-2 text-sm leading-6 text-clinical-ink/70">{topic.summary}</p>
              <ul className="mt-3 space-y-1 text-sm leading-6 text-clinical-ink/75">
                {topic.practiceLens.map((item) => <li key={item}>- {item}</li>)}
              </ul>
            </article>
          ))}
        </div>
      </section>

      <section className="rounded-md border border-clinical-line bg-white p-5 shadow-soft">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
          <SectionTitle icon={Brain} title="Social Work Theory Library" subtitle="Searchable original summaries for high-yield practice frameworks." />
          <label className="relative block w-full lg:max-w-sm">
            <Search className="pointer-events-none absolute left-4 top-3.5 h-4 w-4 text-clinical-ink/55" />
            <input className="focus-ring w-full rounded-md border border-clinical-line py-3 pl-10 pr-3 text-sm" placeholder="Search theories..." value={query} onChange={(event) => setQuery(event.target.value)} />
          </label>
        </div>
        <div className="mt-5 grid gap-4 md:grid-cols-2 xl:grid-cols-3">
          {filteredTheories.map((theory) => (
            <article key={theory.title} className="rounded-md border border-clinical-line p-4">
              <h3 className="text-base font-black text-navy-900">{theory.title}</h3>
              <p className="mt-2 text-sm leading-6 text-clinical-ink/70">{theory.use}</p>
              <div className="mt-3 flex flex-wrap gap-2">
                {theory.concepts.map((concept) => <span key={concept} className="rounded-md bg-purple-50 px-2 py-1 text-xs font-bold text-purple-800">{concept}</span>)}
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="grid gap-6 xl:grid-cols-[1fr_0.85fr]">
        <div className="rounded-md border border-clinical-line bg-white p-5 shadow-soft">
          <SectionTitle icon={ClipboardList} title="Ethics Case Studies" subtitle="Use these for education, supervision prep, and exam-style reasoning practice." />
          <div className="mt-5 space-y-4">
            {caseStudies.map((study) => (
              <article key={study.title} className="rounded-md border border-clinical-line bg-clinical-gray p-4">
                <h3 className="text-base font-black text-navy-900">{study.title}</h3>
                <p className="mt-2 text-sm leading-6 text-clinical-ink/75">{study.scenario}</p>
                <div className="mt-3 rounded-md bg-white p-3">
                  <p className="text-sm font-bold text-navy-900">Reflection prompts</p>
                  <ul className="mt-2 space-y-1 text-sm leading-6 text-clinical-ink/70">
                    {study.prompts.map((prompt) => <li key={prompt}>- {prompt}</li>)}
                  </ul>
                </div>
                <p className="mt-3 text-sm leading-6 text-clinical-ink/70"><span className="font-bold text-navy-900">Discussion lens:</span> {study.discussion}</p>
              </article>
            ))}
          </div>
        </div>

        <div className="rounded-md border border-clinical-line bg-white p-5 shadow-soft">
          <SectionTitle icon={FileQuestion} title="Ethics Practice Questions" subtitle="Short educational questions with answers and explanations." />
          <div className="mt-5 space-y-4">
            {questions.map((item, index) => {
              const selected = selectedQuestion[index];
              return (
                <article key={item.stem} className="rounded-md border border-clinical-line bg-clinical-gray p-4">
                  <p className="text-xs font-bold uppercase tracking-wide text-purple-700">{item.category}</p>
                  <h3 className="mt-2 text-sm font-bold leading-6 text-navy-900">{item.stem}</h3>
                  <div className="mt-3 grid gap-2">
                    {item.options.map((option, optionIndex) => (
                      <button key={option} type="button" className={`focus-ring rounded-md border px-3 py-2 text-left text-sm font-medium ${selected !== undefined && optionIndex === item.answer ? "border-green-300 bg-green-50 text-green-900" : selected === optionIndex ? "border-red-300 bg-red-50 text-red-900" : "border-clinical-line bg-white text-clinical-ink hover:bg-purple-50"}`} onClick={() => setSelectedQuestion({ ...selectedQuestion, [index]: optionIndex })}>
                        {String.fromCharCode(65 + optionIndex)}. {option}
                      </button>
                    ))}
                  </div>
                  {selected !== undefined ? <p className="mt-3 rounded-md bg-white p-3 text-sm leading-6 text-clinical-ink/75"><span className="font-bold text-navy-900">Explanation:</span> {item.explanation}</p> : null}
                </article>
              );
            })}
          </div>
        </div>
      </section>

      <section className="rounded-md border border-clinical-line bg-white p-5 shadow-soft">
        <SectionTitle icon={School} title="School Social Work Resource Center" subtitle="Jump from knowledge review into AdaptSW school social work tools." />
        <div className="mt-5 grid gap-3 md:grid-cols-2 xl:grid-cols-5">
          {schoolResources.map((resource) => (
            <Link key={resource.href} href={resource.href} className="focus-ring rounded-md border border-clinical-line bg-clinical-gray p-4 hover:border-purple-200 hover:bg-purple-50">
              <span className="block text-sm font-black text-navy-900">{resource.title}</span>
              <span className="mt-2 block text-sm leading-6 text-clinical-ink/65">{resource.description}</span>
              <span className="mt-3 inline-flex items-center gap-1 text-xs font-bold text-purple-800">Open <ArrowRight className="h-3.5 w-3.5" /></span>
            </Link>
          ))}
        </div>
      </section>

      <section className="rounded-md border border-purple-100 bg-purple-50 p-5">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <div>
            <h2 className="text-lg font-black text-navy-900">Professional Development Center Integration</h2>
            <p className="mt-1 text-sm leading-6 text-clinical-ink/70">Move from ethics summaries and theory review into quizzes, flashcards, simulations, explanations, and learning pathways.</p>
          </div>
          <Link href="/professional-development-center" className="focus-ring inline-flex items-center justify-center gap-2 rounded-md bg-navy-900 px-4 py-3 text-sm font-semibold text-white hover:bg-navy-800">
            <Sparkles className="h-4 w-4" />
            Open Professional Development Center
          </Link>
        </div>
      </section>

      <p className="rounded-md border border-amber-200 bg-amber-50 p-4 text-sm font-medium leading-6 text-amber-950">{disclaimer}</p>
    </div>
  );
}

function FeatureCard({ icon: Icon, title, text }: { icon: typeof Brain; title: string; text: string }) {
  return (
    <article className="rounded-md border border-clinical-line bg-white p-5 shadow-soft">
      <Icon className="h-6 w-6 text-purple-700" />
      <h3 className="mt-4 text-base font-black text-navy-900">{title}</h3>
      <p className="mt-2 text-sm leading-6 text-clinical-ink/65">{text}</p>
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
