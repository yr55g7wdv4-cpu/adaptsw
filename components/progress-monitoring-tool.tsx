"use client";

import { Download, Plus } from "lucide-react";
import { useMemo, useState } from "react";
import { exportPdf } from "@/lib/exporters";
import { PrivacyWarning } from "@/components/privacy-warning";

type Row = {
  date: string;
  behaviorFrequency: number;
  attendance: number;
  copingSkillUse: number;
  goalProgress: number;
};

export function ProgressMonitoringTool() {
  const [rows, setRows] = useState<Row[]>([
    { date: "Week 1", behaviorFrequency: 5, attendance: 80, copingSkillUse: 2, goalProgress: 35 },
    { date: "Week 2", behaviorFrequency: 4, attendance: 85, copingSkillUse: 3, goalProgress: 45 },
    { date: "Week 3", behaviorFrequency: 3, attendance: 90, copingSkillUse: 4, goalProgress: 58 }
  ]);
  const [form, setForm] = useState<Row>({ date: "", behaviorFrequency: 0, attendance: 0, copingSkillUse: 0, goalProgress: 0 });

  const summary = useMemo(() => rows.map((row) => `${row.date}: behavior frequency ${row.behaviorFrequency}, attendance ${row.attendance}%, coping use ${row.copingSkillUse}, goal progress ${row.goalProgress}%`).join("\n"), [rows]);

  function addRow() {
    if (!form.date.trim()) return;
    setRows([...rows, form]);
    setForm({ date: "", behaviorFrequency: 0, attendance: 0, copingSkillUse: 0, goalProgress: 0 });
  }

  return (
    <div>
      <PrivacyWarning />
      <div className="grid gap-6 xl:grid-cols-[0.8fr_1.2fr]">
        <section className="rounded-md border border-clinical-line bg-white p-5 shadow-soft">
          <h2 className="text-lg font-semibold text-navy-900">Add De-identified Data Point</h2>
          <div className="mt-5 space-y-4">
            {[
              ["date", "Date or week", "Week 4"],
              ["behaviorFrequency", "Behavior frequency", "3"],
              ["attendance", "Attendance percent", "95"],
              ["copingSkillUse", "Coping skill use", "4"],
              ["goalProgress", "Goal progress percent", "60"]
            ].map(([key, label, placeholder]) => (
              <label key={key} className="block">
                <span className="text-sm font-medium text-clinical-ink">{label}</span>
                <input
                  className="focus-ring mt-2 w-full rounded-md border border-clinical-line px-3 py-2.5"
                  type={key === "date" ? "text" : "number"}
                  placeholder={placeholder}
                  value={String(form[key as keyof Row])}
                  onChange={(event) => setForm({ ...form, [key]: key === "date" ? event.target.value : Number(event.target.value) })}
                />
              </label>
            ))}
          </div>
          <button type="button" className="focus-ring mt-6 inline-flex w-full items-center justify-center gap-2 rounded-md bg-navy-900 px-4 py-3 font-medium text-white hover:bg-navy-800" onClick={addRow}>
            <Plus className="h-4 w-4" />
            Add Data Point
          </button>
        </section>

        <section className="rounded-md border border-clinical-line bg-white p-5 shadow-soft">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <h2 className="text-lg font-semibold text-navy-900">Progress Charts</h2>
              <p className="mt-1 text-sm text-clinical-ink/65">Simple non-identifying tracker for team review.</p>
            </div>
            <button type="button" className="focus-ring inline-flex items-center gap-2 rounded-md border border-clinical-line px-3 py-2 text-sm font-medium text-navy-800 hover:bg-navy-50" onClick={() => exportPdf("Progress Monitoring Summary", summary)}>
              <Download className="h-4 w-4" />
              PDF
            </button>
          </div>
          <div className="mt-5 grid gap-4 lg:grid-cols-2">
            <Chart title="Behavior Frequency" rows={rows} keyName="behaviorFrequency" color="#dc2626" />
            <Chart title="Attendance %" rows={rows} keyName="attendance" color="#0f766e" />
            <Chart title="Coping Skill Use" rows={rows} keyName="copingSkillUse" color="#2563eb" />
            <Chart title="Goal Progress %" rows={rows} keyName="goalProgress" color="#7c3aed" />
          </div>
        </section>
      </div>
    </div>
  );
}

function Chart({ title, rows, keyName, color }: { title: string; rows: Row[]; keyName: keyof Row; color: string }) {
  const values = rows.map((row) => Number(row[keyName]));
  const max = Math.max(1, ...values);
  const points = values.map((value, index) => {
    const x = 30 + index * (260 / Math.max(1, values.length - 1));
    const y = 150 - (value / max) * 110;
    return `${x},${y}`;
  }).join(" ");

  return (
    <div className="rounded-md border border-clinical-line bg-clinical-gray p-4">
      <h3 className="text-sm font-semibold text-navy-900">{title}</h3>
      <svg className="mt-3 h-44 w-full" viewBox="0 0 320 180" role="img" aria-label={`${title} chart`}>
        <path d="M30 20 V150 H300" fill="none" stroke="#94a3b8" strokeWidth="2" />
        <polyline points={points} fill="none" stroke={color} strokeWidth="4" strokeLinecap="round" />
        {values.map((value, index) => {
          const x = 30 + index * (260 / Math.max(1, values.length - 1));
          const y = 150 - (value / max) * 110;
          return <circle key={`${value}-${index}`} cx={x} cy={y} r="5" fill={color} />;
        })}
      </svg>
    </div>
  );
}
