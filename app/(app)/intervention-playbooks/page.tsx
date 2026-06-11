import { PageHeader } from "@/components/page-header";
import { ToolkitResourcePage } from "@/components/toolkit-resource-page";

const playbooks = [
  "School Refusal",
  "ADHD",
  "Anxiety",
  "Autism",
  "Anger/Aggression",
  "Attendance",
  "Executive Functioning",
  "Peer Conflict",
  "Emotional Regulation",
  "Transition Difficulties",
  "Grief/Loss",
  "Crisis Re-Entry"
].map((title) => ({
  title: `${title} Intervention Playbook`,
  category: "Intervention Playbooks",
  description: `A de-identified school social work playbook for ${title.toLowerCase()} concerns.`,
  details: ["Overview.", "Warning signs.", "Interview questions.", "School and parent strategies.", "Printable tools and progress monitoring ideas."],
  templateIntro: "Use this playbook as an educational drafting and planning resource. Do not enter names, dates of birth, student IDs, addresses, phone numbers, email addresses, or other identifying information about students, clients, or families.",
  templateSections: [
    { heading: "Overview", prompts: [`Primary concern area: ${title}.`, "Common school impact:", "Strengths or protective factors to look for:"], notesLabel: "Planning notes" },
    { heading: "Warning Signs", checklist: ["Change in attendance, participation, or work completion.", "Increased distress, conflict, avoidance, or withdrawal.", "Difficulty with transitions, routines, peer interaction, or adult direction.", "Caregiver or teacher reports of increased concern.", "Patterns that interfere with access to learning or school connection."] },
    { heading: "Interview Questions", prompts: ["What part of the school day is hardest?", "What helps on better days?", "Who feels safe or supportive at school?", "What has already been tried?", "What would make the next small step easier?"], notesLabel: "Student/caregiver/team input" },
    { heading: "School Strategies", checklist: ["Identify one trusted adult connection.", "Use predictable routines and visual supports.", "Break expectations into small steps.", "Provide discreet help-seeking options.", "Use strengths-based feedback and progress checks."] },
    { heading: "Parent Strategies", checklist: ["Share a simple home-school plan.", "Use consistent routines and calm language.", "Reinforce attendance, coping, or skill practice.", "Coordinate outside support when appropriate.", "Keep communication focused on practical next steps."] },
    { heading: "Printable Tools", checklist: ["Check-in/check-out sheet.", "Coping plan.", "Home-school communication log.", "Goal tracking sheet.", "Reflection or problem-solving worksheet."] },
    { heading: "Documentation and Monitoring", checklist: ["Document observable patterns.", "Track frequency, duration, intensity, attendance, or goal progress.", "Review interventions tried and response.", "Identify next team action.", "Consider related tools such as IEP Goals, FBA, BIP, Progress Monitoring, Parent Handouts, or Community Resources."] }
  ]
}));

export default function InterventionPlaybooksPage() {
  return (
    <>
      <PageHeader eyebrow="Drafting tools" title="Intervention Playbooks" description="Searchable, printable school social work playbooks for common concerns, strategies, documentation ideas, and progress monitoring." />
      <ToolkitResourcePage title="Intervention Playbooks" items={playbooks} disclaimer="Do not enter names, dates of birth, student IDs, addresses, phone numbers, email addresses, or other identifying information about students, clients, or families. Resource directories may display public agency contact information." />
    </>
  );
}
