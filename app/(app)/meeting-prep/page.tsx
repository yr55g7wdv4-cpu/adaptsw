import { DecisionSupportTool } from "@/components/decision-support-tool";
import { PageHeader } from "@/components/page-header";
import { gradeBandOptions, meetingPrepSections, meetingTypes, relatedDecisionResources } from "@/lib/decision-support-config";

export default function MeetingPrepPage() {
  return (
    <>
      <PageHeader eyebrow="Meeting support" title="Meeting Prep Assistant" description="Prepare agendas, questions, parent-friendly explanations, next steps, documentation reminders, and follow-up checklists." />
      <DecisionSupportTool
        title="Meeting Prep Assistant"
        description="Use this to organize a clear, strengths-based meeting plan."
        fields={[
          { name: "meetingType", label: "Meeting type", type: "select", options: meetingTypes },
          { name: "gradeBand", label: "Grade band", type: "select", options: gradeBandOptions },
          { name: "mainConcerns", label: "Main concerns", type: "textarea" },
          { name: "parentConcerns", label: "Parent concerns", type: "textarea" },
          { name: "teacherConcerns", label: "Teacher concerns", type: "textarea" },
          { name: "dataAvailable", label: "Data available", type: "textarea" },
          { name: "difficultTopics", label: "Anticipated difficult topics", type: "textarea" }
        ]}
        outputSections={meetingPrepSections}
        relatedResources={relatedDecisionResources}
      />
    </>
  );
}

