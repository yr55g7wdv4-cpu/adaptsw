import { DeidentifiedGenerator } from "@/components/deidentified-generator";
import { PageHeader } from "@/components/page-header";

export default function GroupCurriculumPage() {
  return (
    <>
      <PageHeader
        eyebrow="Group counseling"
        title="Group Counseling Curriculum Builder"
        description="Build de-identified multi-session group counseling plans with activities, prompts, worksheets, and parent extension ideas."
      />
      <DeidentifiedGenerator
        kind="groupCurriculum"
        title="Group Counseling Curriculum"
        description="Generate a multi-session curriculum. Keep all entries broad and de-identified."
        fields={[
          { name: "gradeBand", label: "Grade band", type: "select", options: ["Pre-K", "Elementary", "Middle School", "High School"] },
          { name: "topic", label: "Topic", placeholder: "Anxiety, anger, social skills, attendance, executive functioning" },
          { name: "numberOfSessions", label: "Number of sessions", type: "number", placeholder: "6" },
          { name: "groupGoal", label: "Group goal", type: "textarea", placeholder: "Overall skill or outcome for the group." }
        ]}
      />
    </>
  );
}
