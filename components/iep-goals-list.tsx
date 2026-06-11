"use client";

import { RefreshCw, Target } from "lucide-react";
import { useEffect, useState } from "react";
import { exportPdf, exportWord } from "@/lib/exporters";

type IepGoal = {
  id: string;
  student_name: string;
  student_age: number | null;
  grade: string;
  diagnosis: string | null;
  presenting_concern: string | null;
  current_level_of_performance: string | null;
  goal_area: string;
  generated_goal: string;
  created_at: string;
};

export function IepGoalsList() {
  const [goals, setGoals] = useState<IepGoal[]>([]);
  const [selected, setSelected] = useState<IepGoal | null>(null);
  const [status, setStatus] = useState("Loading saved IEP goals...");

  async function loadGoals() {
    setStatus("Loading saved IEP goals...");
    const response = await fetch("/api/iep-goals");
    const data = await response.json();

    if (!response.ok) {
      setStatus(data.error ?? "Unable to load IEP goals.");
      return;
    }

    setGoals(data.iepGoals);
    setSelected(data.iepGoals[0] ?? null);
    setStatus(data.iepGoals.length ? "" : "No saved IEP goals yet.");
  }

  useEffect(() => {
    loadGoals();
  }, []);

  return (
    <section className="mt-8 grid gap-6 xl:grid-cols-[0.8fr_1.2fr]">
      <div className="rounded-md border border-clinical-line bg-white p-5 shadow-soft">
        <div className="flex items-center justify-between gap-3">
          <h2 className="text-lg font-semibold text-navy-900">Saved IEP Goals</h2>
          <button
            type="button"
            aria-label="Refresh IEP goals"
            className="focus-ring rounded-md border border-clinical-line p-2 text-navy-800 hover:bg-navy-50"
            onClick={loadGoals}
          >
            <RefreshCw className="h-4 w-4" />
          </button>
        </div>
        {status ? <p className="mt-5 rounded-md bg-navy-50 p-3 text-sm text-navy-800">{status}</p> : null}
        <div className="mt-5 space-y-3">
          {goals.map((goal) => (
            <button
              type="button"
              key={goal.id}
              className="focus-ring flex w-full items-start gap-3 rounded-md border border-clinical-line p-3 text-left hover:bg-navy-50"
              onClick={() => setSelected(goal)}
            >
              <Target className="mt-1 h-4 w-4 text-navy-700" />
              <span>
                <span className="block font-medium text-clinical-ink">{goal.student_name}</span>
                <span className="mt-1 block text-sm text-clinical-ink/65">
                  {goal.grade} · {goal.goal_area}
                </span>
                <span className="mt-1 block text-xs uppercase tracking-wide text-clinical-ink/55">
                  {new Date(goal.created_at).toLocaleDateString()}
                </span>
              </span>
            </button>
          ))}
        </div>
      </div>

      <div className="rounded-md border border-clinical-line bg-white p-5 shadow-soft">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h2 className="text-lg font-semibold text-navy-900">{selected ? selected.student_name : "IEP Goal Preview"}</h2>
            {selected ? <p className="mt-1 text-sm text-clinical-ink/65">Goal area: {selected.goal_area}</p> : null}
          </div>
          {selected ? (
            <div className="flex gap-2">
              <button className="focus-ring rounded-md border border-clinical-line px-3 py-2 text-sm font-medium text-navy-800 hover:bg-navy-50" type="button" onClick={() => exportWord("IEP Goal", selected.generated_goal)}>
                Word
              </button>
              <button className="focus-ring rounded-md border border-clinical-line px-3 py-2 text-sm font-medium text-navy-800 hover:bg-navy-50" type="button" onClick={() => exportPdf("IEP Goal", selected.generated_goal)}>
                PDF
              </button>
            </div>
          ) : null}
        </div>
        <pre className="mt-5 min-h-[420px] whitespace-pre-wrap rounded-md border border-clinical-line bg-clinical-gray p-4 text-sm leading-6 text-clinical-ink">
          {selected?.generated_goal ?? "Select a saved IEP goal to preview it."}
        </pre>
      </div>
    </section>
  );
}

