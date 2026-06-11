import type { LucideIcon } from "lucide-react";

export function StatCard({
  label,
  value,
  icon: Icon
}: {
  label: string;
  value: string;
  icon: LucideIcon;
}) {
  return (
    <div className="rounded-lg border border-clinical-line bg-white p-5 shadow-soft transition duration-200 hover:-translate-y-0.5 hover:border-purple-200 hover:shadow-lg">
      <div className="flex items-center justify-between">
        <span className="text-sm font-medium text-clinical-ink/70">{label}</span>
        <span className="rounded-lg bg-purple-50 p-2.5 text-purple-700">
          <Icon className="h-4 w-4" />
        </span>
      </div>
      <p className="mt-5 text-3xl font-black text-navy-900">{value}</p>
    </div>
  );
}
