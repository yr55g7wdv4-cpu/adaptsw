import { PageHeader } from "@/components/page-header";
import { ProgressMonitoringTool } from "@/components/progress-monitoring-tool";

export default function ProgressMonitoringPage() {
  return (
    <>
      <PageHeader eyebrow="Progress tracking" title="Progress Monitoring System" description="Track non-identifying behavior frequency, attendance, coping skill use, and goal progress with simple charts." />
      <ProgressMonitoringTool />
    </>
  );
}
