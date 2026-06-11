import { DeidentifiedGenerator } from "@/components/deidentified-generator";
import { PageHeader } from "@/components/page-header";

export default function SocialStoriesPage() {
  return (
    <>
      <PageHeader
        eyebrow="Printable support"
        title="Social Story Generator"
        description="Draft age-appropriate social stories for school routines, social skills, transitions, regulation, and classroom expectations."
      />
      <DeidentifiedGenerator
        kind="socialStory"
        title="Social Story"
        description="Use broad, de-identified details. Do not enter names or identifying information."
        fields={[
          { name: "gradeBand", label: "Grade band", type: "select", options: ["Pre-K", "Elementary", "Middle School", "High School"] },
          { name: "topic", label: "Topic", placeholder: "Transitions, sharing, safe hands, attendance, coping, peer conflict" },
          { name: "concern", label: "Concern", type: "textarea", placeholder: "De-identified concern or setting." },
          { name: "skillToTeach", label: "Skill to teach", type: "textarea", placeholder: "Expected skill, replacement behavior, or routine." },
          { name: "tone", label: "Tone", type: "select", options: ["Warm and simple", "Encouraging", "Calm and direct", "Teen-friendly"] }
        ]}
      />
    </>
  );
}
