import { DecisionSupportTool } from "@/components/decision-support-tool";
import { PageHeader } from "@/components/page-header";
import { gradeBandOptions, presentLevelsSections, relatedDecisionResources } from "@/lib/decision-support-config";

export default function PresentLevelsBuilderPage() {
  return (
    <>
      <PageHeader eyebrow="IEP drafting" title="Present Levels Builder 2.0" description="Build de-identified present levels with strengths, needs, impact, baseline, accommodations, services, and related goals." />
      <DecisionSupportTool
        title="Present Levels Builder 2.0"
        description="Draft a structured present-levels planning summary using de-identified educational context."
        fields={[
          { name: "gradeBand", label: "Grade band", type: "select", options: gradeBandOptions },
          { name: "strengths", label: "Strengths", type: "textarea" },
          { name: "needs", label: "Needs", type: "textarea" },
          { name: "academicSocialEmotional", label: "Academic/social/emotional summary", type: "textarea" },
          { name: "baseline", label: "Measurable baseline", type: "textarea" },
          { name: "parentInput", label: "Parent input summary", type: "textarea" },
          { name: "teacherInput", label: "Teacher input summary", type: "textarea" }
        ]}
        outputSections={presentLevelsSections}
        relatedResources={[...relatedDecisionResources, { href: "/goal-bank", label: "Goal Bank", description: "Find related IEP goal examples." }]}
      />
    </>
  );
}

