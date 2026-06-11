import { PageHeader } from "@/components/page-header";
import { ResourceBatchSlicer } from "@/components/resource-batch-slicer";

export default function ResourceBatchSlicerPage() {
  return (
    <>
      <PageHeader
        eyebrow="Toolkit production utility"
        title="Resource Batch Slicer"
        description="Upload poster batch images, slice supported grids into individual PNG posters, preview crops, manually adjust boundaries, rename files, and save them into the Toolkit poster folder."
      />
      <ResourceBatchSlicer />
    </>
  );
}
