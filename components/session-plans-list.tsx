"use client";

import { ClipboardList, RefreshCw } from "lucide-react";
import { useEffect, useState } from "react";

type SessionPlan = {
  id: string;
  age: number;
  grade: string | null;
  concerns: string;
  presenting_problem: string;
  treatment_goal: string;
  generated_plan: string;
  created_at: string;
};

export function SessionPlansList() {
  const [plans, setPlans] = useState<SessionPlan[]>([]);
  const [selected, setSelected] = useState<SessionPlan | null>(null);
  const [status, setStatus] = useState("Loading saved session plans...");

  async function loadPlans() {
    setStatus("Loading saved session plans...");
    const response = await fetch("/api/session-plans");
    const data = await response.json();

    if (!response.ok) {
      setStatus(data.error ?? "Unable to load session plans.");
      return;
    }

    setPlans(data.sessionPlans);
    setSelected(data.sessionPlans[0] ?? null);
    setStatus(data.sessionPlans.length ? "" : "No saved session plans yet.");
  }

  useEffect(() => {
    loadPlans();
  }, []);

  return (
    <section className="mt-8 grid gap-6 xl:grid-cols-[0.8fr_1.2fr]">
      <div className="rounded-md border border-clinical-line bg-white p-5 shadow-soft">
        <div className="flex items-center justify-between gap-3">
          <h2 className="text-lg font-semibold text-navy-900">Saved Session Plans</h2>
          <button
            type="button"
            aria-label="Refresh session plans"
            className="focus-ring rounded-md border border-clinical-line p-2 text-navy-800 hover:bg-navy-50"
            onClick={loadPlans}
          >
            <RefreshCw className="h-4 w-4" />
          </button>
        </div>
        {status ? <p className="mt-5 rounded-md bg-navy-50 p-3 text-sm text-navy-800">{status}</p> : null}
        <div className="mt-5 space-y-3">
          {plans.map((plan) => (
            <button
              type="button"
              key={plan.id}
              className="focus-ring flex w-full items-start gap-3 rounded-md border border-clinical-line p-3 text-left hover:bg-navy-50"
              onClick={() => setSelected(plan)}
            >
              <ClipboardList className="mt-1 h-4 w-4 text-navy-700" />
              <span>
                <span className="block font-medium text-clinical-ink">{plan.concerns}</span>
                <span className="mt-1 block text-sm text-clinical-ink/65">Age {plan.age}{plan.grade ? `, ${plan.grade}` : ""}</span>
                <span className="mt-1 block text-xs uppercase tracking-wide text-clinical-ink/55">
                  {new Date(plan.created_at).toLocaleDateString()}
                </span>
              </span>
            </button>
          ))}
        </div>
      </div>

      <div className="rounded-md border border-clinical-line bg-white p-5 shadow-soft">
        <h2 className="text-lg font-semibold text-navy-900">{selected ? "Session Plan Draft" : "Session Plan Preview"}</h2>
        {selected ? (
          <div className="mt-3 space-y-1 text-sm text-clinical-ink/70">
            <p>Presenting problem: {selected.presenting_problem}</p>
            <p>Treatment goal: {selected.treatment_goal}</p>
          </div>
        ) : null}
        <pre className="mt-5 min-h-[420px] whitespace-pre-wrap rounded-md border border-clinical-line bg-clinical-gray p-4 text-sm leading-6 text-clinical-ink">
          {selected?.generated_plan ?? "Select a saved session plan to preview it."}
        </pre>
      </div>
    </section>
  );
}
