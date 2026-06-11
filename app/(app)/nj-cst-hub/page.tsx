import { PageHeader } from "@/components/page-header";
import { ToolkitResourcePage } from "@/components/toolkit-resource-page";

const items = [
  {
    title: "CST Roles and Responsibilities",
    category: "CST Reference",
    description: "Quick-reference guide for CST roles and collaborative responsibilities.",
    details: ["CST role overview.", "School Social Worker role.", "School Psychologist role.", "LDTC role.", "Case Manager role."],
    templateIntro: "Educational resource only. Not legal advice. Users must follow district procedures, NJDOE guidance, IDEA, and N.J.A.C. 6A:14.",
    templateSections: [
      { heading: "Team Role Overview", checklist: ["Review referral concerns and existing data.", "Participate in evaluation planning and eligibility discussions.", "Collaborate with caregivers, teachers, school leaders, and related service providers.", "Support IEP, annual review, reevaluation, and transition planning as assigned."] },
      { heading: "School Social Worker Role", checklist: ["Family/social/developmental history.", "Parent/caregiver engagement.", "Attendance, social-emotional, community, and family context.", "Resource connection and crisis support planning as appropriate."] },
      { heading: "School Psychologist Role", checklist: ["Cognitive, behavioral, adaptive, and social-emotional assessment questions as assigned.", "Observation and consultation.", "Eligibility and educational impact discussions.", "Intervention and behavior support input."] },
      { heading: "LDTC and Case Manager Roles", checklist: ["Academic and learning profile review.", "Educational assessment and instructional planning input.", "Case coordination and meeting organization.", "Timeline and documentation tracking through district systems."] }
    ]
  },
  {
    title: "NJ Special Education Workflow",
    category: "Workflow",
    description: "Workflow map for referral through transition planning.",
    details: ["Referral workflow.", "Evaluation planning.", "Initial evaluation.", "Eligibility.", "IEP, annual review, reevaluation, transition planning."],
    templateIntro: "Educational workflow only. Verify requirements using current district procedures, NJDOE guidance, IDEA, and N.J.A.C. 6A:14.",
    templateSections: [
      { heading: "Referral and Evaluation Planning", checklist: ["Referral concern identified.", "Existing supports and data reviewed.", "Parent/caregiver communication completed through district process.", "Evaluation questions and suspected areas of need discussed.", "Required notices and consent handled through approved procedures."] },
      { heading: "Initial Evaluation and Eligibility", checklist: ["Evaluations completed by assigned qualified staff.", "Reports reviewed by team.", "Parent/caregiver input included.", "Educational impact discussed.", "Eligibility category considered using current official criteria."] },
      { heading: "IEP and Ongoing Review", checklist: ["Present levels, goals, services, accommodations, and placement discussed if eligible.", "Annual review monitors progress and program needs.", "Reevaluation planning reviews current data and continued eligibility/service needs.", "Transition planning addressed according to current requirements."] }
    ]
  },
  {
    title: "NJ Timeline Quick Reference",
    category: "Timelines",
    description: "Dashboard-style timeline tracker with required verification reminders.",
    details: ["Referral timelines.", "Evaluation planning timelines.", "Initial evaluation timelines.", "Eligibility and IEP timelines.", "Reevaluation timelines."],
    templateIntro: "Educational resource only. Not legal advice. Users must follow district procedures, NJDOE guidance, IDEA, and N.J.A.C. 6A:14.",
    templateSections: [
      { heading: "Timeline Areas to Verify", checklist: ["Referral meeting requirements.", "Evaluation planning timing.", "Consent date and evaluation period.", "Eligibility meeting timeline.", "IEP development and implementation timeline.", "Annual review timeline.", "Reevaluation/triennial timeline."] },
      { heading: "Tracking Fields", prompts: ["Referral received:", "Evaluation planning meeting:", "Consent date:", "Evaluation due date:", "Eligibility meeting:", "IEP meeting:", "Annual review:", "Reevaluation:"], notesLabel: "District verification notes" }
    ]
  },
  {
    title: "CST Meeting Checklists",
    category: "Checklists",
    description: "Printable checklists for referral, evaluation, eligibility, IEP, reevaluation, and transition planning meetings.",
    details: ["Initial referral checklist.", "Evaluation checklist.", "Eligibility meeting checklist.", "IEP meeting checklist.", "Reevaluation checklist.", "Transition planning checklist."],
    templateIntro: "Checklist support only. Confirm requirements with current district procedures, NJDOE guidance, IDEA, and N.J.A.C. 6A:14.",
    templateSections: [
      { heading: "Initial Referral and Evaluation", checklist: ["Concern clarified.", "Interventions tried summarized.", "Existing data gathered.", "Parent/caregiver communication planned.", "Evaluation questions identified.", "Required staff consulted.", "Consent and notices handled through district process."] },
      { heading: "Eligibility and IEP", checklist: ["Reports reviewed.", "Educational impact discussed.", "Parent/caregiver input included.", "Eligibility criteria verified.", "Present levels and goals drafted if appropriate.", "Services, accommodations, placement, and progress monitoring discussed."] },
      { heading: "Reevaluation and Transition", checklist: ["Current data reviewed.", "Continued eligibility and program needs discussed.", "Transition needs considered.", "Timeline target confirmed.", "District documentation completed."] }
    ]
  },
  {
    title: "Parent Meeting Prep Tools",
    category: "Parent Tools",
    description: "Parent-friendly explanations, meeting preparation prompts, FAQs, and procedural safeguards reminders.",
    details: ["Parent-friendly explanations.", "Frequently asked questions.", "Meeting preparation guides.", "Procedural safeguards reminders."],
    templateIntro: "Educational meeting preparation only. Use official district/NJDOE procedural safeguards materials for required notices and rights information.",
    templateSections: [
      { heading: "Parent-Friendly Explanations", prompts: ["Purpose of meeting:", "Who may attend:", "Information the team will review:", "Decisions that may be discussed:", "How parent/caregiver input will be included:"], notesLabel: "Plain-language notes" },
      { heading: "Common Questions", checklist: ["What is CST?", "What is evaluation planning?", "What does consent mean?", "What is eligibility?", "What is an IEP?", "What is annual review?", "What is reevaluation?"] },
      { heading: "Preparation Prompts", prompts: ["Strengths the family wants shared:", "Concerns the family wants discussed:", "Questions the family wants answered:", "Outside information the family may want to share:", "Preferred follow-up method:"], notesLabel: "Meeting prep notes" }
    ]
  }
];

export default function NjCstHubPage() {
  return (
    <>
      <PageHeader eyebrow="New Jersey CST Toolkit" title="NJ CST Resource Center" description="Searchable NJ CST and special education reference guides, workflows, timeline trackers, checklists, and parent meeting preparation tools." />
      <ToolkitResourcePage title="NJ CST Resource Center" items={items} disclaimer="Educational resource only. Not legal advice. Users must follow district procedures, NJDOE guidance, IDEA, and N.J.A.C. 6A:14." />
    </>
  );
}
