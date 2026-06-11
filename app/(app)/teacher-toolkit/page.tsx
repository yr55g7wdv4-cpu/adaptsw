import { PageHeader } from "@/components/page-header";
import { StateGuidanceCard } from "@/components/state-preference";
import { ToolkitResourcePage } from "@/components/toolkit-resource-page";

const items = [
  {
    title: "Classroom Behavior Support Menu",
    category: "Behavior Supports",
    description: "A ready-to-print support menu teachers can use to select consistent classroom interventions.",
    details: ["Choose 2-3 supports to try consistently for two weeks.", "Use observable language.", "Share patterns with support staff when needed."],
    templateIntro: "Use this non-identifying template to plan classroom supports for behavior patterns. Select a small number of strategies, use them consistently, and note what helps the student return to learning.",
    templateSections: [
      { heading: "Classroom Concern", prompts: ["Observable behavior pattern:", "When it usually happens:", "What the student may need:"], notesLabel: "Brief notes" },
      { heading: "Prevention Supports", checklist: ["Post and review 3-5 clear expectations.", "Preview transitions before they happen.", "Offer a seat or workspace adjustment.", "Provide a visual schedule or first/then cue.", "Reduce wait time during difficult transitions."] },
      { heading: "In-the-Moment Supports", checklist: ["Use a calm, private prompt.", "Offer two acceptable choices.", "Provide a brief reset break.", "Use a nonverbal cue instead of public correction.", "Praise the next positive step immediately."] },
      { heading: "Reinforcement Plan", prompts: ["What behavior will be noticed:", "How often feedback will be given:", "Preferred classroom reinforcement:"], notesLabel: "Teacher reflection" }
    ]
  },
  {
    title: "Executive Functioning Classroom Planner",
    category: "Executive Functioning",
    description: "A structured worksheet for planning organization, task initiation, and completion supports.",
    details: ["Break work into visible steps.", "Add checkboxes and time estimates.", "Review what worked at the end of class."],
    templateIntro: "Use this planner to make assignments clearer, reduce overwhelm, and help students move from directions to action.",
    templateSections: [
      { heading: "Assignment Snapshot", prompts: ["Task or activity:", "Due date or class period:", "Materials needed:"], notesLabel: "Teacher notes" },
      { heading: "Break It Down", checklist: ["I know what to do first.", "I have the materials I need.", "I can see the steps.", "I know how long each part should take.", "I know what finished work looks like."] },
      { heading: "Student-Friendly Steps", prompts: ["Step 1:", "Step 2:", "Step 3:", "Step 4:"], notesLabel: "Optional reminders" },
      { heading: "End-of-Class Check", checklist: ["Work is turned in or saved.", "Materials are returned.", "Homework is written down.", "Next step is clear."] }
    ]
  },
  {
    title: "Anxiety Supports in Class",
    category: "Anxiety Supports",
    description: "A professional classroom accommodation template for predictable, discreet anxiety supports.",
    details: ["Use predictable routines.", "Offer discreet support options.", "Reduce public performance pressure when possible."],
    templateIntro: "Use this template to plan classroom supports that preserve dignity, increase predictability, and help students participate without public attention.",
    templateSections: [
      { heading: "Common Anxiety Triggers", checklist: ["Unplanned changes.", "Being called on unexpectedly.", "Timed work.", "Peer conflict.", "Tests or presentations.", "Large group noise or movement."] },
      { heading: "Predictability Supports", checklist: ["Preview schedule changes.", "Post agenda and expected materials.", "Give a quiet heads-up before calling on the student.", "Offer a model or example before independent work."] },
      { heading: "Discreet Help-Seeking Plan", prompts: ["Private signal the student can use:", "Where the student can reset:", "How the student returns to work:"], notesLabel: "Plan notes" },
      { heading: "Teacher Language", checklist: ["I can see this feels hard. Let's start with one step.", "You can use your plan and come back when ready.", "You do not need to explain in front of the class."] }
    ]
  },
  {
    title: "Attendance Support Conversation Guide",
    category: "Attendance Supports",
    description: "A strengths-based script and planning template for attendance conversations.",
    details: ["Use curious language.", "Identify barriers without blame.", "Create one realistic next step."],
    templateIntro: "Use this guide for supportive attendance conversations. Keep the tone calm, practical, and focused on connection to school.",
    templateSections: [
      { heading: "Conversation Starter", prompts: ["I noticed getting to school/class has been hard lately. I want to understand what is getting in the way.", "What part of the morning or school day feels most difficult?", "Who or what helps you get here on better days?"] },
      { heading: "Possible Barriers to Explore", checklist: ["Transportation.", "Sleep or morning routine.", "Anxiety or peer concerns.", "Academic overwhelm.", "Health or family needs.", "Feeling disconnected from school."] },
      { heading: "Return-to-Class Support Plan", prompts: ["One adult connection:", "One first class/check-in location:", "One realistic attendance goal:"], notesLabel: "Follow-up date" },
      { heading: "Encouraging Statements", checklist: ["We are glad you are here today.", "You do not have to fix everything at once.", "Let's make tomorrow a little easier."] }
    ]
  },
  {
    title: "SEL Mini-Lesson: Coping Tools",
    category: "SEL Mini-Lessons",
    description: "A 15-minute classroom lesson plan with practice prompts and student reflection.",
    details: ["Teach three coping tools.", "Practice briefly.", "Have students choose one tool for the week."],
    templateIntro: "Use this mini-lesson to introduce coping tools in a short classroom format. It can be used in morning meeting, advisory, health, or small group.",
    templateSections: [
      { heading: "Lesson Objective", prompts: ["Students will identify at least three coping tools and choose one strategy to practice during the week."] },
      { heading: "Teach and Practice", checklist: ["Name it: Notice the feeling.", "Breathe it: Take three slow breaths.", "Move it: Stretch, wall push, or chair reset.", "Think it: Use one helpful self-talk sentence."] },
      { heading: "Discussion Prompts", prompts: ["Which tool would be easiest to use in class?", "Which tool would help before a test or conflict?", "How can we remind ourselves without interrupting learning?"], notesLabel: "Class examples" },
      { heading: "Student Reflection", prompts: ["One coping tool I can try:", "A time I might use it:", "An adult who can remind me:"], notesLabel: "Optional notes" }
    ]
  },
  {
    title: "Student Support Referral Prep",
    category: "Referral Guidance",
    description: "A de-identified teacher prep form for consulting with school support staff.",
    details: ["Share observable facts.", "Include interventions attempted.", "Use urgent pathways for safety concerns."],
    templateIntro: "Use this template before consulting with student support staff. Do not enter names, dates of birth, student IDs, addresses, phone numbers, email addresses, or other identifying information about students, clients, or families in AdaptSW.",
    templateSections: [
      { heading: "Primary Concern", prompts: ["Observable concern:", "How often it occurs:", "When or where it occurs:", "Impact on learning or peer relationships:"], notesLabel: "Brief context" },
      { heading: "Supports Already Tried", checklist: ["Private check-in.", "Seat or environment adjustment.", "Visual reminders.", "Break or reset option.", "Family contact through approved school process.", "Academic chunking or modified directions."] },
      { heading: "Data to Bring", checklist: ["Dates or pattern notes.", "Work completion pattern.", "Attendance or tardy pattern.", "Behavior frequency notes.", "Strengths and successful strategies."] },
      { heading: "Urgency Reminder", prompts: ["For safety concerns, threats, suspected abuse/neglect, or crisis needs, follow district policy and urgent reporting procedures immediately."], notesLabel: "Next consultation step" }
    ]
  }
];

export default function TeacherToolkitPage() {
  return (
    <>
      <PageHeader eyebrow="Teacher supports" title="Teacher Toolkit" description="Printable teacher-facing supports for behavior, executive functioning, anxiety, attendance, SEL, and referral guidance." />
      <div className="mb-6">
        <StateGuidanceCard context="school" />
      </div>
      <ToolkitResourcePage title="Teacher Toolkit" items={items} />
    </>
  );
}
