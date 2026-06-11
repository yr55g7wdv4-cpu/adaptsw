export type WorkflowMemory = {
  source: string;
  updatedAt: string;
  values: Record<string, string>;
};

const workflowMemoryKey = "adaptsw-workflow-memory-v1";

export function readWorkflowMemory(): WorkflowMemory | null {
  if (typeof window === "undefined") return null;
  try {
    const value = window.localStorage.getItem(workflowMemoryKey);
    return value ? JSON.parse(value) as WorkflowMemory : null;
  } catch {
    return null;
  }
}

export function writeWorkflowMemory(source: string, values: Record<string, string>) {
  if (typeof window === "undefined") return;
  window.localStorage.setItem(workflowMemoryKey, JSON.stringify({ source, values, updatedAt: new Date().toISOString() } satisfies WorkflowMemory));
}

export function clearWorkflowMemory() {
  if (typeof window === "undefined") return;
  window.localStorage.removeItem(workflowMemoryKey);
}
