import { PageHeader } from "@/components/page-header";
import { PlatformIntelligenceTool } from "@/components/platform-intelligence-tool";

export default function SchoolClinicalConnectorPage() {
  return <div><PageHeader eyebrow="Coordinated planning" title="School-Clinical Connector" description="Create aligned school and clinical recommendations from one de-identified cross-setting picture while preserving professional roles and information-sharing boundaries." /><PlatformIntelligenceTool mode="connector" /></div>;
}
