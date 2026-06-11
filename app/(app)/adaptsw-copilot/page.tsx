import { PageHeader } from "@/components/page-header";
import { PlatformIntelligenceTool } from "@/components/platform-intelligence-tool";

export default function AdaptSWCopilotPage() {
  return <div><PageHeader eyebrow="AdaptSW intelligence" title="AdaptSW Copilot" description="Answer four connected questions: what is the need, what should happen next, how should it be documented, and what evidence supports the approach?" /><PlatformIntelligenceTool mode="copilot" /></div>;
}
