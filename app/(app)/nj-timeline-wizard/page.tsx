import { DecisionSupportTool } from "@/components/decision-support-tool";
import { PageHeader } from "@/components/page-header";
import { meetingTypes, njTimelineSections } from "@/lib/decision-support-config";

export default function NjTimelineWizardPage() {
  return (
    <>
      <PageHeader eyebrow="New Jersey CST" title="NJ Timeline Wizard" description="Organize timeline reminders, next steps, team actions, and parent communication reminders." />
      <DecisionSupportTool
        title="NJ Timeline Wizard"
        description="Educational timeline support only. Verify all calculations with district procedures and current official guidance."
        fields={[
          { name: "referralDate", label: "Referral date", type: "date" },
          { name: "consentDate", label: "Consent date", type: "date" },
          { name: "meetingType", label: "Meeting type", type: "select", options: meetingTypes },
          { name: "currentStage", label: "Current stage", placeholder: "Referral review, consent received, evaluations underway..." }
        ]}
        outputSections={njTimelineSections}
        relatedResources={[{ href: "/nj-cst-hub", label: "NJ CST Hub", description: "CST roles, workflow, checklists, and timeline tracker." }, { href: "/meeting-prep", label: "Meeting Prep", description: "Prepare parent-friendly agendas and follow-up checklists." }]}
        disclaimer="Educational resource only. Verify with district procedures, NJDOE guidance, IDEA, and N.J.A.C. 6A:14."
      />
    </>
  );
}
