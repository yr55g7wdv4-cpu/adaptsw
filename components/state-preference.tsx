"use client";

import { MapPinned } from "lucide-react";
import { useEffect, useState } from "react";
import { defaultStateCode, getStateProfile, stateOptions, type StateCode } from "@/lib/state-resources";

const storageKey = "adaptsw:selected-state";

export function useSelectedStateProfile() {
  const [stateCode, setStateCode] = useState<StateCode>(defaultStateCode);

  useEffect(() => {
    const stored = window.localStorage.getItem(storageKey) as StateCode | null;
    if (stored && stateOptions.some((profile) => profile.code === stored)) {
      setStateCode(stored);
    }
  }, []);

  function updateState(nextState: StateCode) {
    setStateCode(nextState);
    window.localStorage.setItem(storageKey, nextState);
    window.dispatchEvent(new CustomEvent("adaptsw-state-change", { detail: nextState }));
  }

  useEffect(() => {
    function handleStateChange(event: Event) {
      const custom = event as CustomEvent<StateCode>;
      if (custom.detail) setStateCode(custom.detail);
    }
    window.addEventListener("adaptsw-state-change", handleStateChange);
    return () => window.removeEventListener("adaptsw-state-change", handleStateChange);
  }, []);

  return { profile: getStateProfile(stateCode), stateCode, updateState };
}

export function StateSelectorCard() {
  const { profile, stateCode, updateState } = useSelectedStateProfile();

  return (
    <section className="rounded-md border border-clinical-line bg-white p-5 shadow-soft">
      <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
        <div className="flex items-start gap-3">
          <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-md bg-purple-50 text-purple-700">
            <MapPinned className="h-5 w-5" />
          </span>
          <div>
            <h2 className="text-lg font-black text-navy-900">State Settings</h2>
            <p className="mt-1 text-sm leading-6 text-clinical-ink/70">Select the state used for state-specific guidance where AdaptSW has content available.</p>
          </div>
        </div>
        <select className="focus-ring rounded-md border border-clinical-line px-3 py-2.5 text-sm" value={stateCode} onChange={(event) => updateState(event.target.value as StateCode)}>
          {stateOptions.map((state) => <option key={state.code} value={state.code}>{state.name}</option>)}
        </select>
      </div>
      <div className="mt-4 rounded-md bg-clinical-gray p-4 text-sm leading-6 text-clinical-ink/75">
        <span className="font-bold text-navy-900">{profile.name}</span> is currently selected. Launch depth: <span className="font-bold text-navy-900">{profile.launchDepth}</span>.
        <span className="mt-1 block">{profile.verificationReminder}</span>
      </div>
    </section>
  );
}

export function StateGuidanceCard({ context }: { context: "school" | "professional" }) {
  const { profile } = useSelectedStateProfile();
  const guidance = context === "school" ? profile.schoolGuidance : profile.professionalDevelopmentGuidance;

  return (
    <section className="rounded-md border border-purple-100 bg-purple-50 p-5">
      <p className="text-xs font-bold uppercase tracking-wide text-purple-700">Selected state: {profile.name}</p>
      <h2 className="mt-2 text-lg font-black text-navy-900">{profile.name} Guidance</h2>
      <p className="mt-1 text-sm text-clinical-ink/70">{profile.specialEducationAgency}</p>
      <ul className="mt-4 space-y-2 text-sm leading-6 text-purple-950">
        {guidance.map((item) => <li key={item}>- {item}</li>)}
      </ul>
      <div className="mt-4 flex flex-wrap gap-2">
        {profile.resourceCategories.map((item) => <span key={item} className="rounded-md bg-white px-2.5 py-1 text-xs font-bold text-purple-800">{item}</span>)}
      </div>
    </section>
  );
}
