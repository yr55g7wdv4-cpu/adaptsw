import { DecisionSupportTool } from "@/components/decision-support-tool";
import { PageHeader } from "@/components/page-header";
import { cstSections, gradeBandOptions, relatedDecisionResources } from "@/lib/decision-support-config";

export default function CstThinkingAssistantPage() {
  return (
    <>
      <PageHeader eyebrow="CST decision support" title="CST Thinking Assistant" description="Organize concerns, identify data gaps, and prepare thoughtful CST questions without determining eligibility." />
      <DecisionSupportTool
        title="CST Thinking Assistant"
        description="Use this to decide what data is needed and what areas the team may need to explore."
        fields={[
          { name: "gradeBand", label: "Grade band", type: "select", options: gradeBandOptions },
          { name: "mainConcerns", label: "Main concerns", type: "textarea" },
          { name: "academicConcerns", label: "Academic concerns", type: "textarea" },
          { name: "behavioralConcerns", label: "Behavioral concerns", type: "textarea" },
          { name: "socialEmotionalConcerns", label: "Social/emotional concerns", type: "textarea" },
          { name: "attendanceConcerns", label: "Attendance concerns", type: "textarea" },
          { name: "parentConcerns", label: "Parent concerns", type: "textarea" },
          { name: "teacherConcerns", label: "Teacher concerns", type: "textarea" },
          { name: "interventionsTried", label: "Interventions tried", type: "textarea" },
          { name: "strengths", label: "Strengths", type: "textarea" }
        ]}
        outputSections={cstSections}
        relatedResources={[...relatedDecisionResources, { href: "/eligibility-guide", label: "Eligibility Guide", description: "Review eligibility-area cards and cautions." }]}
        disclaimer="This does not determine eligibility and is not legal advice."
      />
    </>
  );
}

