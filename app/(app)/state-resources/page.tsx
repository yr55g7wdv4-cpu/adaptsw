import { PageHeader } from "@/components/page-header";
import { StateResourceCenter } from "@/components/state-resource-center";
import { fallbackStateResourceEntries, type StateResourceEntry } from "@/lib/state-resource-center-data";
import { createClient } from "@/lib/supabase/server";

export default async function StateResourcesPage() {
  const resources = await getStateResources();

  return (
    <div className="space-y-6">
      <PageHeader
        eyebrow="State resources"
        title="State Resource Center"
        description="Search official state resource links for licensing, NASW chapters, crisis supports, school social work guidance, special education, IDEA, autism, developmental disability, and family support resources."
      />
      <StateResourceCenter resources={resources} />
    </div>
  );
}

async function getStateResources(): Promise<StateResourceEntry[]> {
  try {
    const supabase = await createClient();
    const { data, error } = await supabase
      .from("state_resource_entries")
      .select("id,state_code,state_name,category,resource_type,title,description,url,source_label,tags,sort_order")
      .eq("is_active", true)
      .order("state_code", { ascending: true })
      .order("sort_order", { ascending: true });

    if (error || !data?.length) return fallbackStateResourceEntries;
    return data as StateResourceEntry[];
  } catch {
    return fallbackStateResourceEntries;
  }
}
