"use client";

import { ExternalLink, Search } from "lucide-react";
import { useMemo, useState } from "react";
import { StateGuidanceCard, useSelectedStateProfile } from "@/components/state-preference";
import { stateResourceCategories, type StateResourceEntry } from "@/lib/state-resource-center-data";
import { stateOptions } from "@/lib/state-resources";

export function StateResourceCenter({ resources }: { resources: StateResourceEntry[] }) {
  const { stateCode, updateState, profile } = useSelectedStateProfile();
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("All");

  const filtered = useMemo(() => {
    const normalized = query.trim().toLowerCase();
    return resources
      .filter((resource) => resource.state_code === stateCode)
      .filter((resource) => category === "All" || resource.category === category)
      .filter((resource) => {
        if (!normalized) return true;
        return [
          resource.title,
          resource.description,
          resource.category,
          resource.resource_type,
          resource.source_label,
          resource.tags.join(" ")
        ].join(" ").toLowerCase().includes(normalized);
      })
      .sort((a, b) => a.sort_order - b.sort_order || a.title.localeCompare(b.title));
  }, [category, query, resources, stateCode]);

  return (
    <div className="space-y-6">
      <section className="rounded-md border border-clinical-line bg-white p-5 shadow-soft">
        <div className="grid gap-4 lg:grid-cols-[0.8fr_1fr_0.7fr]">
          <label className="block">
            <span className="text-sm font-semibold text-clinical-ink">State</span>
            <select className="focus-ring mt-2 w-full rounded-md border border-clinical-line px-3 py-2.5 text-sm" value={stateCode} onChange={(event) => updateState(event.target.value)}>
              {stateOptions.map((state) => <option key={state.code} value={state.code}>{state.name}</option>)}
            </select>
          </label>
          <label className="block">
            <span className="text-sm font-semibold text-clinical-ink">Search resources</span>
            <span className="mt-2 flex items-center gap-2 rounded-md border border-clinical-line px-3 py-2.5">
              <Search className="h-4 w-4 text-clinical-ink/50" />
              <input className="w-full bg-transparent text-sm outline-none" value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search licensing, NASW, crisis, DOE, autism, family support..." />
            </span>
          </label>
          <label className="block">
            <span className="text-sm font-semibold text-clinical-ink">Category</span>
            <select className="focus-ring mt-2 w-full rounded-md border border-clinical-line px-3 py-2.5 text-sm" value={category} onChange={(event) => setCategory(event.target.value)}>
              <option>All</option>
              {stateResourceCategories.map((item) => <option key={item}>{item}</option>)}
            </select>
          </label>
        </div>
        <p className="mt-4 rounded-md bg-amber-50 p-3 text-sm font-semibold leading-6 text-amber-950">
          Resources are maintained for informational purposes and may change. Verify information with the official agency.
        </p>
      </section>

      <StateGuidanceCard context="school" />

      <section className="grid gap-4 md:grid-cols-2 xl:grid-cols-5">
        {stateResourceCategories.map((item) => {
          const total = resources.filter((resource) => resource.state_code === stateCode && resource.category === item).length;
          return (
            <button key={item} type="button" className="focus-ring rounded-md border border-clinical-line bg-white p-4 text-left shadow-soft hover:border-purple-200 hover:bg-purple-50" onClick={() => setCategory(item)}>
              <p className="text-xs font-bold uppercase tracking-wide text-purple-700">{total} resources</p>
              <h2 className="mt-2 text-sm font-black leading-5 text-navy-900">{item}</h2>
            </button>
          );
        })}
      </section>

      {filtered.length ? (
        <section className="space-y-5">
          {stateResourceCategories.map((item) => {
            const categoryResources = filtered.filter((resource) => resource.category === item);
            if (!categoryResources.length) return null;
            return (
              <div key={item} className="space-y-3">
                <h2 className="text-lg font-black text-navy-900">{item}</h2>
                <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
                  {categoryResources.map((resource) => <ResourceCard key={resource.id} resource={resource} />)}
                </div>
              </div>
            );
          })}
        </section>
      ) : (
        <section className="rounded-md border border-dashed border-clinical-line bg-white p-8 text-center shadow-soft">
          <p className="text-lg font-black text-navy-900">{profile.name} resources are ready for future expansion.</p>
          <p className="mx-auto mt-2 max-w-2xl text-sm leading-6 text-clinical-ink/70">
            Add official licensing, NASW chapter, crisis, DOE, and community resource entries to the state resource database to populate this state without changing code.
          </p>
        </section>
      )}
    </div>
  );
}

function ResourceCard({ resource }: { resource: StateResourceEntry }) {
  return (
    <article className="flex h-full flex-col rounded-md border border-clinical-line bg-white p-5 shadow-soft">
      <div className="flex items-start justify-between gap-3">
        <div>
          <p className="text-xs font-bold uppercase tracking-wide text-purple-700">{resource.resource_type}</p>
          <h3 className="mt-2 text-base font-black leading-6 text-navy-900">{resource.title}</h3>
        </div>
        <span className="rounded-md bg-clinical-gray px-2.5 py-1 text-xs font-bold text-navy-800">{resource.state_code}</span>
      </div>
      <p className="mt-3 flex-1 text-sm leading-6 text-clinical-ink/70">{resource.description}</p>
      <div className="mt-4 flex flex-wrap gap-2">
        {resource.tags.map((tag) => <span key={tag} className="rounded-md bg-purple-50 px-2.5 py-1 text-xs font-bold text-purple-800">{tag}</span>)}
      </div>
      <a className="focus-ring mt-5 inline-flex items-center justify-center gap-2 rounded-md bg-navy-900 px-4 py-3 text-sm font-semibold text-white hover:bg-navy-800" href={resource.url} target="_blank" rel="noreferrer">
        Open official link
        <ExternalLink className="h-4 w-4" />
      </a>
      <p className="mt-3 text-xs font-semibold text-clinical-ink/55">Source: {resource.source_label}</p>
    </article>
  );
}
