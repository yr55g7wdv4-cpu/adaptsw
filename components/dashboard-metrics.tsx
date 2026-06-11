import { Download, FileCheck2, FolderOpen, Sparkles, WandSparkles } from "lucide-react";
import { StatCard } from "@/components/stat-card";

// Replace this adapter with user-scoped API data when analytics are connected.
const dashboardMetricData = {
  resourcesGenerated: 42,
  documentsCreated: 18,
  libraryItemsSaved: 27,
  downloads: 31,
  pdCoachSessions: 9
};

export function DashboardMetrics() {
  const metrics = [
    { label: "Resources Generated", value: String(dashboardMetricData.resourcesGenerated), icon: WandSparkles },
    { label: "Documents Created", value: String(dashboardMetricData.documentsCreated), icon: FileCheck2 },
    { label: "Library Items Saved", value: String(dashboardMetricData.libraryItemsSaved), icon: FolderOpen },
    { label: "Downloads", value: String(dashboardMetricData.downloads), icon: Download },
    { label: "PD Coach Sessions", value: String(dashboardMetricData.pdCoachSessions), icon: Sparkles }
  ];

  return <section><div className="mb-4"><h2 className="text-xl font-black text-navy-900">Your Workspace</h2><p className="mt-1 text-sm text-clinical-ink/60">A snapshot of your AdaptSW activity.</p></div><div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5">{metrics.map((metric) => <StatCard key={metric.label} {...metric} />)}</div></section>;
}
