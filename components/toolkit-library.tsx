"use client";

import { Download, Eye, Printer, Search, X } from "lucide-react";
import { useMemo, useState } from "react";
import { toolkitPackets, toolkitResources, type ToolkitResource } from "@/lib/toolkit-resources";
import { SaveToLibraryButton } from "@/components/save-to-library-button";

const gradeBands = ["All Grade Bands", "Pre-K", "Elementary", "Middle School", "High School", "Parent Resource", "Teacher Resource", "CST Resource"];
const resourceTypes = ["All Resource Types", "Poster", "Worksheet", "Parent Flyer"];

export function ToolkitLibrary() {
  const [query, setQuery] = useState("");
  const [gradeBand, setGradeBand] = useState("All Grade Bands");
  const [resourceType, setResourceType] = useState("All Resource Types");
  const [preview, setPreview] = useState<ToolkitResource | null>(null);

  const topics = useMemo(() => ["All Topics", ...Array.from(new Set(toolkitResources.map((resource) => resource.topic))).sort()], []);

  const [topic, setTopic] = useState("All Topics");

  const filtered = useMemo(() => {
    const normalized = query.trim().toLowerCase();
    return toolkitResources.filter((resource) => {
      const matchesSearch = !normalized || [
        resource.title,
        resource.description,
        resource.gradeBand,
        resource.topic,
        resource.resourceType,
        resource.tags.join(" ")
      ].join(" ").toLowerCase().includes(normalized);

      return matchesSearch
        && (gradeBand === "All Grade Bands" || resource.gradeBand === gradeBand)
        && (topic === "All Topics" || resource.topic === topic)
        && (resourceType === "All Resource Types" || resource.resourceType === resourceType);
    });
  }, [gradeBand, query, resourceType, topic]);

  return (
    <div className="space-y-6">
      <section className="overflow-hidden rounded-md border border-clinical-line bg-white shadow-soft">
        <div className="grid gap-6 p-6 lg:grid-cols-[1fr_0.75fr] lg:p-8">
          <div>
            <p className="text-sm font-semibold uppercase tracking-wide text-purple-700">Printable resource vault</p>
            <h2 className="mt-2 max-w-3xl text-4xl font-black tracking-tight text-navy-900">Toolkit Library</h2>
            <p className="mt-4 max-w-3xl text-sm leading-6 text-clinical-ink/75">
              Browse individual poster, worksheet, and parent flyer files loaded from the public Toolkit folders. Full packet downloads appear only when a related pack is available.
            </p>
          </div>
          <div className="grid gap-3 sm:grid-cols-3 lg:grid-cols-1">
            <VaultStat label="Resources" value={`${toolkitResources.length}`} />
            <VaultStat label="Posters" value={`${toolkitResources.filter((item) => item.resourceType === "Poster").length}`} />
            <VaultStat label="Full packets" value={`${toolkitPackets.length}`} />
          </div>
        </div>
      </section>

      <section className="rounded-md border border-clinical-line bg-white p-5 shadow-soft">
        <div className="grid gap-4 lg:grid-cols-[1fr_0.45fr_0.45fr_0.45fr]">
          <label>
            <span className="text-sm font-semibold text-clinical-ink">Search</span>
            <span className="mt-2 flex items-center gap-2 rounded-md border border-clinical-line px-3 py-2.5">
              <Search className="h-4 w-4 text-clinical-ink/50" />
              <input className="w-full bg-transparent text-sm outline-none" value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search posters, worksheets, flyers, tags..." />
            </span>
          </label>
          <Select label="Grade band" value={gradeBand} options={gradeBands} onChange={setGradeBand} />
          <Select label="Topic" value={topic} options={topics} onChange={setTopic} />
          <Select label="Type" value={resourceType} options={resourceTypes} onChange={setResourceType} />
        </div>
      </section>

      {filtered.length ? (
        <section className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
          {filtered.map((resource) => (
            <ResourceCard key={resource.id} resource={resource} onPreview={() => setPreview(resource)} />
          ))}
        </section>
      ) : (
        <section className="rounded-md border border-dashed border-clinical-line bg-white p-10 text-center shadow-soft">
          <p className="text-lg font-black text-navy-900">No resources found. Check that resource files are listed in toolkit-resources.ts.</p>
        </section>
      )}

      {preview ? <PreviewModal resource={preview} onClose={() => setPreview(null)} /> : null}
    </div>
  );
}

function ResourceCard({ resource, onPreview }: { resource: ToolkitResource; onPreview: () => void }) {
  const packet = toolkitPackets.find((item) => item.id === resource.packetId);

  return (
    <article className="overflow-hidden rounded-md border border-clinical-line bg-white shadow-soft">
      <button type="button" className="block w-full bg-clinical-gray text-left" onClick={onPreview}>
        <img src={resource.thumbnailUrl} alt={`${resource.title} preview`} className="h-80 w-full object-contain object-top" />
      </button>
      <div className="p-5">
        <div className="flex flex-wrap gap-2">
          <Badge>{resource.gradeBand}</Badge>
          <Badge>{resource.topic}</Badge>
          <Badge>{resource.resourceType}</Badge>
        </div>
        <h3 className="mt-4 text-lg font-black leading-6 text-navy-900">{resource.title}</h3>
        <p className="mt-2 text-sm leading-6 text-clinical-ink/70">{resource.description}</p>
        <div className="mt-4 flex flex-wrap gap-2">
          {resource.tags.map((tag) => <span key={tag} className="rounded-md bg-clinical-gray px-2.5 py-1 text-xs font-semibold text-clinical-ink/70">{tag}</span>)}
        </div>
        <div className="mt-5 grid gap-2 sm:grid-cols-3">
          <button type="button" className="focus-ring inline-flex items-center justify-center gap-2 rounded-md border border-clinical-line px-3 py-2 text-sm font-semibold text-navy-800 hover:bg-navy-50" onClick={onPreview}>
            <Eye className="h-4 w-4" />
            Preview
          </button>
          <a className="focus-ring inline-flex items-center justify-center gap-2 rounded-md bg-purple-700 px-3 py-2 text-sm font-semibold text-white hover:bg-purple-800" href={resource.downloadUrl} download>
            <Download className="h-4 w-4" />
            Download
          </a>
          <button type="button" className="focus-ring inline-flex items-center justify-center gap-2 rounded-md border border-clinical-line px-3 py-2 text-sm font-semibold text-navy-800 hover:bg-navy-50" onClick={() => printResource(resource)}>
            <Printer className="h-4 w-4" />
            Print
          </button>
        </div>
        <SaveToLibraryButton className="mt-2 w-full" resource={{ title: resource.title, type: resource.resourceType, category: resource.resourceType === "Poster" ? "Posters" : resource.resourceType === "Worksheet" ? "Worksheets" : "Parent Handouts", tags: [resource.gradeBand, resource.topic, ...resource.tags], content: resource.description, fileUrl: resource.downloadUrl, sourceTool: "Toolkit Library" }} />
        {packet ? (
          <div className="mt-2 grid gap-2 sm:grid-cols-2"><a className="focus-ring inline-flex w-full items-center justify-center gap-2 rounded-md border border-purple-200 bg-purple-50 px-3 py-2 text-sm font-semibold text-purple-800 hover:bg-purple-100" href={packet.downloadUrl} download><Download className="h-4 w-4" />Download Full Pack</a><SaveToLibraryButton className="w-full" resource={{ title: packet.title, type: "Resource Packet", category: "Saved Packets", tags: [resource.topic, resource.gradeBand], content: `Full printable resource packet related to ${resource.topic}.`, fileUrl: packet.downloadUrl, sourceTool: "Toolkit Library" }} /></div>
        ) : null}
      </div>
    </article>
  );
}

function PreviewModal({ resource, onClose }: { resource: ToolkitResource; onClose: () => void }) {
  const packet = toolkitPackets.find((item) => item.id === resource.packetId);

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-navy-900/70 p-4">
      <section className="max-h-[92vh] w-full max-w-5xl overflow-hidden rounded-md bg-white shadow-2xl">
        <div className="flex items-center justify-between gap-3 border-b border-clinical-line p-4">
          <div>
            <p className="text-xs font-bold uppercase tracking-wide text-purple-700">{resource.gradeBand} / {resource.topic} / {resource.resourceType}</p>
            <h2 className="text-lg font-black text-navy-900">{resource.title}</h2>
          </div>
          <button type="button" aria-label="Close preview" className="focus-ring rounded-md border border-clinical-line p-2 text-navy-800 hover:bg-navy-50" onClick={onClose}>
            <X className="h-5 w-5" />
          </button>
        </div>
        <div className="max-h-[70vh] overflow-auto bg-clinical-gray p-4">
          <img src={resource.thumbnailUrl} alt={`${resource.title} full preview`} className="mx-auto max-h-[66vh] w-auto max-w-full rounded-md bg-white object-contain shadow-soft" />
        </div>
        <div className="grid gap-3 border-t border-clinical-line p-4 sm:grid-cols-3">
          <a className="focus-ring inline-flex items-center justify-center gap-2 rounded-md bg-purple-700 px-4 py-3 text-sm font-semibold text-white hover:bg-purple-800" href={resource.downloadUrl} download>
            <Download className="h-4 w-4" />
            Download
          </a>
          <button type="button" className="focus-ring inline-flex items-center justify-center gap-2 rounded-md border border-clinical-line px-4 py-3 text-sm font-semibold text-navy-800 hover:bg-navy-50" onClick={() => printResource(resource)}>
            <Printer className="h-4 w-4" />
            Print
          </button>
          {packet ? (
            <a className="focus-ring inline-flex items-center justify-center gap-2 rounded-md border border-purple-200 bg-purple-50 px-4 py-3 text-sm font-semibold text-purple-800 hover:bg-purple-100" href={packet.downloadUrl} download>
              <Download className="h-4 w-4" />
              Full Pack
            </a>
          ) : null}
        </div>
        <div className="border-t border-clinical-line p-4"><SaveToLibraryButton className="w-full" resource={{ title: resource.title, type: resource.resourceType, category: resource.resourceType === "Poster" ? "Posters" : resource.resourceType === "Worksheet" ? "Worksheets" : "Parent Handouts", tags: [resource.gradeBand, resource.topic, ...resource.tags], content: resource.description, fileUrl: resource.downloadUrl, sourceTool: "Toolkit Library" }} /></div>
      </section>
    </div>
  );
}

function Select({ label, value, options, onChange }: { label: string; value: string; options: string[]; onChange: (value: string) => void }) {
  return (
    <label>
      <span className="text-sm font-semibold text-clinical-ink">{label}</span>
      <select className="focus-ring mt-2 w-full rounded-md border border-clinical-line px-3 py-2.5 text-sm" value={value} onChange={(event) => onChange(event.target.value)}>
        {options.map((option) => <option key={option}>{option}</option>)}
      </select>
    </label>
  );
}

function Badge({ children }: { children: React.ReactNode }) {
  return <span className="rounded-md bg-purple-50 px-2.5 py-1 text-xs font-bold text-purple-800">{children}</span>;
}

function VaultStat({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-md border border-clinical-line bg-clinical-gray p-4">
      <p className="text-2xl font-black text-navy-900">{value}</p>
      <p className="mt-1 text-xs font-semibold uppercase tracking-wide text-clinical-ink/60">{label}</p>
    </div>
  );
}

function printResource(resource: ToolkitResource) {
  const printWindow = window.open("", "_blank", "width=900,height=1100");
  if (!printWindow) return;

  printWindow.document.write(`
    <html>
      <head>
        <title>${escapeHtml(resource.title)}</title>
        <style>
          @page { size: letter portrait; margin: 0.25in; }
          * { box-sizing: border-box; }
          body { margin: 0; background: #eef2f7; font-family: Arial, sans-serif; color: #172033; }
          .sheet { width: 8in; min-height: 10.5in; margin: 24px auto; background: #fff; display: flex; align-items: center; justify-content: center; overflow: hidden; }
          img { width: 100%; height: 100%; object-fit: contain; display: block; }
          .note { position: fixed; left: 0; right: 0; bottom: 10px; text-align: center; color: #64748b; font-size: 11px; font-weight: 700; }
          @media print { body { background: white; } .sheet { margin: 0; width: auto; min-height: auto; height: 10.5in; } .note { display: none; } }
        </style>
      </head>
      <body>
        <main class="sheet">
          <img src="${escapeHtml(resource.thumbnailUrl)}" alt="${escapeHtml(resource.title)}" />
        </main>
        <div class="note">AdaptSW printable resource / De-identified educational use only</div>
      </body>
    </html>
  `);
  printWindow.document.close();
  printWindow.focus();
  window.setTimeout(() => printWindow.print(), 250);
}

function escapeHtml(value: string) {
  return value.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
}
