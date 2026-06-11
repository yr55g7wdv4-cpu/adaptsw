export type ToolkitResource = {
  id: string;
  title: string;
  description: string;
  gradeBand: "Pre-K" | "Elementary" | "Middle School" | "High School" | "Parent Resource" | "Teacher Resource" | "CST Resource";
  topic: string;
  resourceType: "Poster" | "Worksheet" | "Parent Flyer";
  thumbnailUrl: string;
  downloadUrl: string;
  packetId: string | null;
  tags: string[];
};

export type ToolkitPacket = {
  id: string;
  title: string;
  downloadUrl: string;
};

export const toolkitPackets: ToolkitPacket[] = [
  packet("adhd-executive-functioning-posters", "Download Full Pack: ADHD & Executive Functioning Posters", "/toolkit/posters/adhd-executive-functioning-poster-batch.svg"),
  packet("social-skills-posters", "Download Full Pack: Social Skills Posters", "/toolkit/posters/social-skills-poster-batch.svg"),
  packet("attendance-motivation-posters", "Download Full Pack: Attendance & Motivation Posters", "/toolkit/posters/attendance-motivation-poster-batch.svg"),
  packet("emotional-regulation-worksheets", "Download Full Pack: Emotional Regulation Worksheets", "/toolkit/worksheets/emotional-regulation-worksheet-pack.svg"),
  packet("executive-functioning-worksheets", "Download Full Pack: Executive Functioning Worksheets", "/toolkit/worksheets/executive-functioning-worksheet-pack.svg"),
  packet("social-skills-worksheets", "Download Full Pack: Social Skills Worksheets", "/toolkit/worksheets/social-skills-worksheet-pack.svg"),
  packet("attendance-motivation-worksheets", "Download Full Pack: Attendance & Motivation Worksheets", "/toolkit/worksheets/attendance-motivation-worksheet-pack.svg"),
  packet("counseling-skills-worksheets", "Download Full Pack: Counseling Skills Worksheets", "/toolkit/worksheets/counseling-skills-worksheet-pack.svg"),
  packet("adhd-parent-flyers", "Download Full Pack: ADHD Parent Flyers", "/toolkit/parent-flyers/adhd-parent-flyer-batch.svg"),
  packet("anxiety-parent-flyers", "Download Full Pack: Anxiety Parent Flyers", "/toolkit/parent-flyers/anxiety-parent-flyer-batch.svg"),
  packet("autism-regulation-parent-flyers", "Download Full Pack: Autism & Emotional Regulation Flyers", "/toolkit/parent-flyers/autism-regulation-parent-flyer-batch.svg"),
  packet("behavior-social-skills-parent-flyers", "Download Full Pack: Behavior & Social Skills Flyers", "/toolkit/parent-flyers/behavior-social-skills-parent-flyer-batch.svg"),
  packet("attendance-transition-parent-flyers", "Download Full Pack: Attendance & Transition Flyers", "/toolkit/parent-flyers/attendance-transition-parent-flyer-batch.svg")
];

export const toolkitResources: ToolkitResource[] = [
  poster("safe-hands", "Safe Hands", "Pre-K", "Behavior", "Individual safe-hands poster for early childhood and elementary classrooms.", "/toolkit/posters/Safe Hands.png", "behavior-social-skills-parent-flyers", ["safe hands", "behavior", "classroom"]),
  poster("anger-thermometer", "Anger Thermometer", "Elementary", "Anger", "Individual anger thermometer poster for noticing escalation and choosing coping tools.", "/toolkit/posters/Anger.png", undefined, ["anger", "thermometer", "emotional regulation"]),
  poster("problem-solving-steps", "Problem Solving Steps", "Elementary", "Social Skills", "Individual classroom poster for problem solving, choices, and repair.", "/toolkit/posters/Problem Solving.png", "social-skills-posters", ["problem solving", "conflict", "repair"]),
  poster("feelings-are-okay", "Feelings Are Okay", "Pre-K", "Emotional Regulation", "Individual poster validating feelings while reinforcing safe actions.", "/toolkit/posters/Feelings Are Okay.png", undefined, ["feelings", "calming", "early childhood"]),
  poster("calm-down-corner", "Calm Down Corner", "Pre-K", "Emotional Regulation", "Individual calm-space poster for reset routines and coping choices.", "/toolkit/posters/Calm Mysel.png", undefined, ["calm corner", "coping", "regulation"]),
  poster("coping-skills-menu", "Coping Skills Menu", "Elementary", "Emotional Regulation", "Individual menu of coping choices for classrooms and counseling spaces.", "/toolkit/posters/Coping Skills.png", undefined, ["coping", "skills", "regulation"]),
  poster("friendship-skills", "Friendship Skills", "Elementary", "Social Skills", "Individual poster for joining, listening, including, and repairing.", "/toolkit/posters/Friendship Skills.png", "social-skills-posters", ["friendship", "peer skills", "social skills"]),
  poster("growth-mindset", "Growth Mindset", "Middle School", "Executive Functioning", "Individual poster for effort, feedback, practice, and progress.", "/toolkit/posters/Growth Mindset.png", "adhd-executive-functioning-posters", ["motivation", "mindset", "executive functioning"]),
  poster("feelings-chart", "Feelings Chart", "Pre-K", "Emotional Regulation", "Individual feelings chart for naming emotions and choosing support.", "/toolkit/feelings-chart-generated.png", undefined, ["feelings", "emotions", "visual"]),
  poster("first-then-board", "First/Then Board", "Pre-K", "Executive Functioning", "Individual visual support for transitions and task completion.", "/toolkit/first-then-board.svg", "adhd-executive-functioning-posters", ["first then", "transitions", "visual support"]),
  poster("attendance-matters", "Attendance Matters", "Middle School", "Attendance", "Individual attendance poster for motivation and school connection.", "/toolkit/attendance-matters.svg", "attendance-motivation-posters", ["attendance", "motivation", "school refusal"]),
  poster("executive-functioning-planner", "Executive Functioning Planner", "Middle School", "Executive Functioning", "Individual planning visual for organizing tasks and next steps.", "/toolkit/executive-functioning-planner.svg", "adhd-executive-functioning-posters", ["planner", "organization", "executive functioning"]),
  poster("i-can-calm-myself", "I Can Calm Myself", "Elementary", "Emotional Regulation", "Individual poster for self-calming steps and coping practice.", "/toolkit/i-can-calm-myself.svg", undefined, ["self-regulation", "coping", "calming"]),

  worksheet("homework-planner", "Homework Planner", "Middle School", "Executive Functioning", "Individual worksheet for tracking assignments, materials, and next steps.", "/toolkit/worksheets/Worksheet Pack 2.png", "executive-functioning-worksheets", ["homework", "planner", "executive functioning"]),
  worksheet("emotional-regulation-reflection", "Emotional Regulation Reflection", "Elementary", "Emotional Regulation", "Individual worksheet for triggers, body signals, coping plans, and reflection.", "/toolkit/worksheets/Worksheet 1.png", "emotional-regulation-worksheets", ["triggers", "body signals", "coping"]),
  worksheet("social-skills-reflection", "Social Skills Reflection", "Elementary", "Social Skills", "Individual worksheet for friendship choices, conversation, and repair.", "/toolkit/worksheets/worksheet pack 3.png", "social-skills-worksheets", ["friendship", "repair", "reflection"]),
  worksheet("attendance-motivation-map", "Attendance Motivation Map", "Middle School", "Attendance", "Individual worksheet for attendance barriers, re-entry planning, and motivation.", "/toolkit/worksheets/worksheet pack 4.png", "attendance-motivation-worksheets", ["attendance", "barriers", "motivation"]),
  worksheet("counseling-skills-plan", "Counseling Skills Plan", "High School", "Emotional Regulation", "Individual worksheet for strengths, coping, problem solving, and self-advocacy.", "/toolkit/worksheets/worksheet pack 5.png", "counseling-skills-worksheets", ["coping", "strengths", "self-advocacy"]),
  worksheet("package-1-1", "Emotional Regulation Worksheet", "Elementary", "Emotional Regulation", "Individual worksheet asset from the separated toolkit package.", "/toolkit/Package 1.1.png", "emotional-regulation-worksheets", ["worksheet", "regulation", "package"]),
  worksheet("package-1-2", "Coping Practice Worksheet", "Elementary", "Emotional Regulation", "Individual worksheet asset from the separated toolkit package.", "/toolkit/Package 1.2.png", "emotional-regulation-worksheets", ["worksheet", "coping", "package"]),
  worksheet("package-2-1", "Executive Functioning Worksheet", "Middle School", "Executive Functioning", "Individual worksheet asset from the separated toolkit package.", "/toolkit/Package 2.1.png", "executive-functioning-worksheets", ["worksheet", "planning", "package"]),
  worksheet("package-3-1", "Social Skills Worksheet", "Elementary", "Social Skills", "Individual worksheet asset from the separated toolkit package.", "/toolkit/Package 3.1.png", "social-skills-worksheets", ["worksheet", "social skills", "package"]),

  flyer("understanding-adhd", "Understanding ADHD", "ADHD", "Individual parent flyer for understanding ADHD and home-school supports.", "/toolkit/parent-flyers/7d6b96a7-c66e-4f92-ad8a-b04551abb23d.png", "adhd-parent-flyers", ["ADHD", "parent flyer", "family support"]),
  flyer("supporting-anxiety", "Supporting Anxiety", "Anxiety", "Individual parent flyer for anxiety support, brave steps, and calming routines.", "/toolkit/parent-flyers/2.png", "anxiety-parent-flyers", ["anxiety", "parent flyer", "coping"]),
  flyer("autism-regulation-support", "Autism & Regulation Support", "Autism", "Individual parent flyer for autism, transitions, sensory planning, and regulation.", "/toolkit/parent-flyers/3.png", "autism-regulation-parent-flyers", ["autism", "regulation", "parent flyer"]),
  flyer("behavior-social-skills-support", "Behavior & Social Skills Support", "Behavior", "Individual parent flyer for expectations, reinforcement, repair, and peer skills.", "/toolkit/parent-flyers/4.png", "behavior-social-skills-parent-flyers", ["behavior", "social skills", "parent flyer"]),
  flyer("attendance-transition-support", "Attendance & Transition Support", "Attendance", "Individual parent flyer for routines, attendance barriers, and transition planning.", "/toolkit/parent-flyers/8.png", "attendance-transition-parent-flyers", ["attendance", "transition", "parent flyer"]),
  flyer("family-transition-planning", "Family Transition Planning", "Transition Planning", "Individual parent flyer for family support and transition planning.", "/toolkit/parent-flyers/9.png", "attendance-transition-parent-flyers", ["transition", "family support", "parent flyer"]),
  flyer("parent-resource-5", "Parent Support Flyer", "Social Skills", "Individual parent flyer asset from the separated toolkit package.", "/toolkit/5.png", "behavior-social-skills-parent-flyers", ["parent flyer", "social skills", "support"]),
  flyer("parent-resource-6", "Family Support Flyer", "Behavior", "Individual parent flyer asset from the separated toolkit package.", "/toolkit/6.png", "behavior-social-skills-parent-flyers", ["parent flyer", "behavior", "support"]),
  flyer("parent-resource-7", "Home Support Flyer", "Attendance", "Individual parent flyer asset from the separated toolkit package.", "/toolkit/7.png", "attendance-transition-parent-flyers", ["parent flyer", "attendance", "support"])
];

function packet(id: string, title: string, downloadUrl: string): ToolkitPacket {
  return { id, title, downloadUrl };
}

function poster(id: string, title: string, gradeBand: ToolkitResource["gradeBand"], topic: string, description: string, url: string, packetId: string | undefined, tags: string[]): ToolkitResource {
  return { id, title, description, gradeBand, topic, resourceType: "Poster", thumbnailUrl: url, downloadUrl: url, packetId: packetId ?? null, tags };
}

function worksheet(id: string, title: string, gradeBand: ToolkitResource["gradeBand"], topic: string, description: string, url: string, packetId: string | undefined, tags: string[]): ToolkitResource {
  return { id, title, description, gradeBand, topic, resourceType: "Worksheet", thumbnailUrl: url, downloadUrl: url, packetId: packetId ?? null, tags };
}

function flyer(id: string, title: string, topic: string, description: string, url: string, packetId: string | undefined, tags: string[]): ToolkitResource {
  return { id, title, description, gradeBand: "Parent Resource", topic, resourceType: "Parent Flyer", thumbnailUrl: url, downloadUrl: url, packetId: packetId ?? null, tags };
}
