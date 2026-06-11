import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const root = join(process.cwd(), "public", "toolkit");

const palettes = {
  regulation: ["#2563eb", "#7c3aed", "#22c55e", "#f8fafc"],
  calm: ["#0f766e", "#38bdf8", "#a7f3d0", "#f8fafc"],
  social: ["#db2777", "#7c3aed", "#fbbf24", "#fff7ed"],
  attention: ["#ea580c", "#0ea5e9", "#fde68a", "#f8fafc"],
  attendance: ["#16a34a", "#2563eb", "#bbf7d0", "#f8fafc"],
  parent: ["#334155", "#0f766e", "#c7d2fe", "#ffffff"]
};

const assets = [
  ["posters", "problem-solving-steps.svg", "Problem Solving Steps", "Pause, think, choose, repair", "Elementary", "Social Skills", palettes.social, ["Stop and breathe", "Name the problem", "Think of choices", "Choose a safe step", "Repair and reflect"]],
  ["posters", "feelings-are-okay.svg", "Feelings Are Okay", "All feelings are welcome. All actions need safety.", "Pre-K", "Emotional Regulation", palettes.regulation, ["Name it", "Feel it", "Ask for help", "Choose a calm tool"]],
  ["posters", "calm-down-corner.svg", "Calm Down Corner", "A reset space for safe choices", "Pre-K", "Emotional Regulation", palettes.calm, ["Breathe", "Squeeze", "Draw", "Count", "Return ready"]],
  ["posters", "i-can-calm-myself.svg", "I Can Calm Myself", "Small steps for big feelings", "Elementary", "Emotional Regulation", palettes.calm, ["Breathe slowly", "Relax shoulders", "Use kind words", "Try again"]],
  ["posters", "safe-hands.svg", "Safe Hands", "Hands help, build, care, and stay safe", "Pre-K", "Behavior", palettes.attention, ["Helping hands", "Gentle hands", "Quiet hands", "Hands to self"]],
  ["posters", "anger-thermometer.svg", "Anger Thermometer", "Notice the level before it gets too hot", "Elementary", "Anger", palettes.regulation, ["1 Calm", "2 Bothered", "3 Frustrated", "4 Angry", "5 Unsafe"]],
  ["posters", "coping-skills-menu.svg", "Coping Skills Menu", "Pick one tool and practice when calm", "Elementary", "Emotional Regulation", palettes.regulation, ["Move", "Breathe", "Draw", "Talk", "Drink water", "Take space"]],
  ["posters", "friendship-skills.svg", "Friendship Skills", "Ways to connect, include, and repair", "Elementary", "Social Skills", palettes.social, ["Invite", "Listen", "Share", "Include", "Repair"]],
  ["posters", "growth-mindset.svg", "Growth Mindset", "Progress grows through practice", "Middle School", "Executive Functioning", palettes.attention, ["Try a strategy", "Ask for feedback", "Practice again", "Track progress"]],
  ["posters", "adhd-executive-functioning-poster-batch.svg", "ADHD & Executive Functioning Posters", "Batch 2 classroom displays", "Elementary to High School", "ADHD / Executive Functioning", palettes.attention, ["Focus checklist", "Task starter", "Planner routine", "Break plan", "Materials check"]],
  ["posters", "social-skills-poster-batch.svg", "Social Skills Posters", "Batch 3 classroom displays", "Pre-K to Middle School", "Social Skills", palettes.social, ["Conversation map", "Joining play", "Conflict repair", "Respectful words", "Friendship choices"]],
  ["posters", "attendance-motivation-poster-batch.svg", "Attendance & Motivation Posters", "Batch 4 classroom displays", "Middle to High School", "Attendance / Motivation", palettes.attendance, ["Show up", "Start small", "Ask for support", "Track wins", "Plan tomorrow"]],
  ["worksheets", "emotional-regulation-worksheet-pack.svg", "Worksheet Pack 1", "Emotional Regulation", "Elementary to Middle School", "Worksheet Pack", palettes.regulation, ["Trigger map", "Body signals", "Coping plan", "Reflection sheet", "Progress tracker"]],
  ["worksheets", "executive-functioning-worksheet-pack.svg", "Worksheet Pack 2", "Executive Functioning", "Elementary to High School", "Worksheet Pack", palettes.attention, ["Assignment tracker", "Planner page", "Task breakdown", "Materials routine", "Weekly reflection"]],
  ["worksheets", "social-skills-worksheet-pack.svg", "Worksheet Pack 3", "Social Skills", "Pre-K to Middle School", "Worksheet Pack", palettes.social, ["Conversation script", "Conflict reflection", "Friendship checklist", "Repair plan", "Perspective taking"]],
  ["worksheets", "attendance-motivation-worksheet-pack.svg", "Worksheet Pack 4", "Attendance & Motivation", "Middle to High School", "Worksheet Pack", palettes.attendance, ["Barrier reflection", "Morning plan", "Goal tracker", "Motivation map", "Return plan"]],
  ["worksheets", "counseling-skills-worksheet-pack.svg", "Worksheet Pack 5", "Counseling Skills", "Elementary to High School", "Worksheet Pack", palettes.calm, ["Strengths map", "Coping menu", "Problem solving", "Self-advocacy", "Follow-up plan"]],
  ["parent-flyers", "adhd-parent-flyer-batch.svg", "Flyer Batch 1", "ADHD Parent Flyers", "Parent Resource", "ADHD", palettes.parent, ["Home routines", "Short directions", "Movement breaks", "Positive feedback", "School collaboration"]],
  ["parent-flyers", "anxiety-parent-flyer-batch.svg", "Flyer Batch 2", "Anxiety Parent Flyers", "Parent Resource", "Anxiety", palettes.parent, ["Validate feelings", "Practice brave steps", "Predictable routines", "Calming tools", "When to seek support"]],
  ["parent-flyers", "autism-regulation-parent-flyer-batch.svg", "Flyer Batch 3", "Autism & Emotional Regulation Flyers", "Parent Resource", "Autism / Regulation", palettes.parent, ["Preview changes", "Visual supports", "Sensory planning", "Calm communication", "Team coordination"]],
  ["parent-flyers", "behavior-social-skills-parent-flyer-batch.svg", "Flyer Batch 4", "Behavior & Social Skills Flyers", "Parent Resource", "Behavior / Social Skills", palettes.parent, ["Clear expectations", "Repair practice", "Choice language", "Reinforcement", "Peer support"]],
  ["parent-flyers", "attendance-transition-parent-flyer-batch.svg", "Flyer Batch 5", "Attendance & Transition Flyers", "Parent Resource", "Attendance / Transition", palettes.parent, ["Morning routine", "Barrier planning", "Re-entry support", "Transition checklist", "Next steps"]]
];

for (const [folder] of assets) mkdirSync(join(root, folder), { recursive: true });

for (const [folder, filename, title, subtitle, grade, topic, palette, items] of assets) {
  writeFileSync(join(root, folder, filename), svg({ title, subtitle, grade, topic, palette, items }));
}

function svg({ title, subtitle, grade, topic, palette, items }) {
  const [primary, secondary, accent, paper] = palette;
  const cards = items.map((item, index) => {
    const y = 500 + index * 82;
    return `
      <g>
        <rect x="92" y="${y}" width="664" height="58" rx="18" fill="${index % 2 ? "#ffffff" : paper}" stroke="${accent}" stroke-width="2"/>
        <circle cx="128" cy="${y + 29}" r="16" fill="${primary}"/>
        <path d="M121 ${y + 29} L127 ${y + 36} L139 ${y + 20}" fill="none" stroke="#fff" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>
        <text x="158" y="${y + 37}" font-family="Arial, sans-serif" font-size="25" font-weight="800" fill="#172033">${escapeXml(item)}</text>
      </g>`;
  }).join("");

  return `<?xml version="1.0" encoding="UTF-8"?>
<svg xmlns="http://www.w3.org/2000/svg" width="850" height="1100" viewBox="0 0 850 1100" role="img" aria-label="${escapeXml(title)}">
  <defs>
    <linearGradient id="bg" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="${paper}"/>
      <stop offset="48%" stop-color="${primary}"/>
      <stop offset="100%" stop-color="${secondary}"/>
    </linearGradient>
    <filter id="shadow" x="-20%" y="-20%" width="140%" height="140%">
      <feDropShadow dx="0" dy="14" stdDeviation="18" flood-color="#0f172a" flood-opacity=".18"/>
    </filter>
  </defs>
  <rect width="850" height="1100" fill="#f8fafc"/>
  <rect x="34" y="32" width="782" height="1036" rx="34" fill="#fff" stroke="#dbe3ef" stroke-width="4"/>
  <path d="M34 32 H816 V414 C714 360 626 438 512 378 C408 324 316 388 222 330 C132 274 78 318 34 282 Z" fill="url(#bg)"/>
  <circle cx="710" cy="112" r="68" fill="#fff" opacity=".22"/>
  <circle cx="140" cy="156" r="38" fill="#fff" opacity=".20"/>
  <path d="M94 390 C190 326 286 420 398 350 C508 282 600 362 756 274 V414 H94 Z" fill="#fff" opacity=".18"/>
  <g filter="url(#shadow)">
    <rect x="516" y="226" width="198" height="132" rx="28" fill="#fff" opacity=".96"/>
    <path d="M552 268 H678 M552 302 H646 M552 336 H694" stroke="#172033" stroke-width="13" stroke-linecap="round" opacity=".14"/>
    <circle cx="480" cy="315" r="46" fill="${accent}"/>
    <path d="M440 390 Q480 344 524 390 L510 446 H454 Z" fill="#fff"/>
    <path d="M604 168 L640 124 L676 168 L640 212 Z" fill="#fff" opacity=".9"/>
    <path d="M626 168 H654 M640 154 V182" stroke="#172033" stroke-width="7" stroke-linecap="round" opacity=".65"/>
  </g>
  <text x="88" y="106" font-family="Arial, sans-serif" font-size="17" font-weight="900" letter-spacing="4" fill="#fff">${escapeXml(grade)} / ${escapeXml(topic)}</text>
  <text x="88" y="178" font-family="Arial, sans-serif" font-size="58" font-weight="900" fill="#fff">${lines(title, 18, 88, 178, 58)}</text>
  <text x="92" y="430" font-family="Arial, sans-serif" font-size="25" font-weight="800" fill="#172033">${escapeXml(subtitle)}</text>
  ${cards}
  <rect x="92" y="946" width="664" height="1" fill="#d9e2ef"/>
  <text x="425" y="990" text-anchor="middle" font-family="Arial, sans-serif" font-size="18" font-weight="800" fill="#64748b">AdaptSW Resource Vault / De-identified educational use only</text>
</svg>`;
}

function lines(value, max, x, y, size) {
  const words = value.split(" ");
  const rows = [];
  let row = "";
  for (const word of words) {
    const next = row ? `${row} ${word}` : word;
    if (next.length > max && row) {
      rows.push(row);
      row = word;
    } else {
      row = next;
    }
  }
  if (row) rows.push(row);
  return rows.map((line, index) => `<tspan x="${x}" dy="${index === 0 ? 0 : size * 1.02}">${escapeXml(line)}</tspan>`).join("");
}

function escapeXml(value) {
  return value.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
}
