import { PageHeader } from "@/components/page-header";
import { ToolkitResourcePage } from "@/components/toolkit-resource-page";

const items = [
  {
    title: "Grief Support Classroom Plan",
    category: "Grief Support",
    description: "A printable classroom support plan after a death, loss, or significant community event.",
    details: ["Maintain predictable routine.", "Offer opt-in support without forcing public sharing.", "Coordinate messaging with the crisis team."],
    templateIntro: "Use this template to plan calm, predictable classroom supports after a loss. Follow district crisis guidance and use approved messaging from school leadership or the crisis team.",
    templateSections: [
      { heading: "Classroom Stabilization", checklist: ["Keep the daily routine visible and predictable.", "Use simple, age-appropriate language approved by the crisis team.", "Provide a quiet space or pass option for students who need a break.", "Avoid requiring students to discuss grief publicly.", "Remind students which adults are available for support."] },
      { heading: "Teacher Talking Points", prompts: ["What students may hear from adults:", "What students can do if they feel upset:", "How students can ask for help privately:"], notesLabel: "Approved language or school script" },
      { heading: "Watch-For Signs", checklist: ["Withdrawal or unusual silence.", "Tearfulness or irritability.", "Difficulty concentrating.", "Repeated requests to leave class.", "Peer conflict or sudden behavior change."] },
      { heading: "Team Coordination", prompts: ["Support staff to consult:", "Caregiver communication process:", "Follow-up check-in plan:"], notesLabel: "Next steps" }
    ]
  },
  {
    title: "School Re-entry Plan",
    category: "Re-entry Plans",
    description: "A structured re-entry template for returning after hospitalization, crisis, extended absence, or discipline event.",
    details: ["Reduce overwhelm points.", "Identify trusted adults.", "Plan check-ins and classroom supports."],
    templateIntro: "Use this de-identified planning template to support a student's return to school. Complete formal re-entry planning through approved district procedures and team decision-making.",
    templateSections: [
      { heading: "Return Plan Snapshot", prompts: ["Reason for re-entry planning:", "Primary transition concern:", "Classes or times of day that may need support:"], notesLabel: "Team notes" },
      { heading: "First Week Supports", checklist: ["Morning check-in with a trusted adult.", "Reduced transition demands when appropriate.", "Clear plan for missed work.", "Private signal for help or a break.", "End-of-day check-out during the initial return period."] },
      { heading: "Trusted Adult and Location Plan", prompts: ["Primary check-in adult:", "Backup adult:", "Reset location:", "How the student returns to class:"], notesLabel: "Schedule details" },
      { heading: "Communication Plan", prompts: ["Who updates caregivers:", "Who updates teachers:", "When the team reviews the plan:"], notesLabel: "Follow-up date" }
    ]
  },
  {
    title: "Suicide Risk Support Planning Draft",
    category: "Suicide Risk Support",
    description: "A non-clinical support planning worksheet to organize school follow-up after required crisis procedures.",
    details: ["Not a substitute for risk assessment.", "Use emergency services and district protocols when needed.", "Coordinate supervision and caregiver notification per policy."],
    templateIntro: "This template is not a risk assessment, safety assessment, or emergency service. Use only after following district crisis protocols, required reporting procedures, and supervisor guidance.",
    templateSections: [
      { heading: "Immediate Protocol Reminder", checklist: ["Follow district crisis and suicide risk procedures immediately.", "Contact emergency services for imminent danger.", "Notify required school personnel according to policy.", "Complete caregiver notification according to district procedure.", "Document actions using approved district forms."] },
      { heading: "School Support Plan", prompts: ["Supervision or check-in plan approved by team:", "Safe location or support office:", "Classroom transition support:", "Plan for unstructured times:"], notesLabel: "Support notes" },
      { heading: "Protective Supports to Reinforce", checklist: ["Trusted adult connection.", "Reduced isolation during high-risk times.", "Clear help-seeking pathway.", "Caregiver collaboration.", "Connection to outside provider or emergency support when appropriate."] },
      { heading: "Follow-Up Coordination", prompts: ["Team member responsible for follow-up:", "Date/time of next check-in:", "Documentation location/process:"], notesLabel: "Supervisor guidance" }
    ]
  },
  {
    title: "Threat Concern Documentation Draft",
    category: "Threat Concern Documentation",
    description: "A factual documentation organizer for threat-related concerns before using official district forms.",
    details: ["Use district threat assessment procedures.", "Document observable facts.", "Notify appropriate school safety leads."],
    templateIntro: "Use this worksheet only to organize factual observations. It does not replace district threat assessment procedures, law enforcement guidance, emergency response, or required documentation.",
    templateSections: [
      { heading: "Protocol Reminder", checklist: ["Follow district threat assessment procedures immediately.", "Notify required school safety leads or team members.", "Use emergency procedures for imminent danger.", "Avoid investigating beyond your role.", "Use official district documentation forms."] },
      { heading: "Observable Information", prompts: ["What was seen or heard:", "When and where it occurred:", "Who reported the concern:", "Exact words used if known:"], notesLabel: "Factual notes only" },
      { heading: "Context to Share With Team", checklist: ["Known precipitating event.", "Access concerns reported to school team.", "Prior interventions or supports.", "Peer or classroom context.", "Immediate supervision steps taken."] },
      { heading: "Actions Taken", prompts: ["Who was notified:", "Time of notification:", "Immediate safety steps:", "Next required procedure:"], notesLabel: "Documentation follow-up" }
    ]
  },
  {
    title: "Parent Crisis Communication Template",
    category: "Parent Communication",
    description: "A calm, factual communication planning template for caregiver outreach after a crisis concern.",
    details: ["Use approved language.", "Avoid confidential information about other students.", "Document outreach according to district practice."],
    templateIntro: "Use this template to prepare calm, factual caregiver communication. Always follow district policy, supervisor guidance, and confidentiality requirements.",
    templateSections: [
      { heading: "Communication Goals", checklist: ["Share concern in factual, non-alarming language.", "Explain immediate school support steps.", "Avoid details about other students.", "Invite caregiver input.", "Provide next steps and approved contacts."] },
      { heading: "Opening Script Draft", prompts: ["I am calling because we want to partner with you around a concern that came up today.", "Here is what we observed or were told:", "Here are the immediate steps we took at school:"], notesLabel: "Approved talking points" },
      { heading: "Questions for Caregiver", prompts: ["Have you noticed similar concerns at home?", "Are there current stressors or changes we should be aware of?", "What helps your child calm, communicate, or feel supported?"], notesLabel: "Caregiver input" },
      { heading: "Closing and Follow-Up", prompts: ["Next school contact:", "Recommended outside or crisis supports if applicable:", "Date/time for follow-up:"], notesLabel: "Outreach documentation" }
    ]
  },
  {
    title: "Short-Term Classroom Support Plan",
    category: "Classroom Support",
    description: "A one-page classroom support template for students or groups after crisis, distress, or difficult events.",
    details: ["Use predictable routines.", "Offer breaks and trusted adult support.", "Monitor needs and communicate with the team."],
    templateIntro: "Use this template to support classroom stability after a crisis or distressing event. Keep supports practical, temporary, and coordinated with the school support team.",
    templateSections: [
      { heading: "Classroom Needs", prompts: ["Current classroom impact:", "Times of day needing extra support:", "Students or group needs to monitor without naming individuals:"], notesLabel: "Classroom notes" },
      { heading: "Universal Supports", checklist: ["Post the agenda and expectations.", "Begin with a predictable opening routine.", "Offer a quiet independent option.", "Use calm reminders and brief directions.", "Limit unnecessary surprises or public correction."] },
      { heading: "Break and Support Options", prompts: ["Break location:", "How students request support:", "How students return to class:", "Adult available for consultation:"], notesLabel: "Support details" },
      { heading: "Monitoring and Follow-Up", checklist: ["Check classroom climate daily during the support period.", "Share patterns with the support team.", "Adjust supports based on student response.", "Return to typical routines as stability improves."] }
    ]
  }
];

export default function CrisisToolkitPage() {
  return (
    <>
      <PageHeader eyebrow="Crisis support" title="Crisis Toolkit" description="Draft crisis-related school support resources, templates, and planning prompts." />
      <ToolkitResourcePage title="Crisis Toolkit" items={items} disclaimer="Not a substitute for emergency services, crisis protocols, risk assessment, threat assessment, or district policy. Follow your district procedures immediately for safety concerns." />
    </>
  );
}
