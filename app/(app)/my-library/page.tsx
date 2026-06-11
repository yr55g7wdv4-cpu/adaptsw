import { MyLibrary } from "@/components/my-library";
import { PageHeader } from "@/components/page-header";

export default function MyLibraryPage() {
  return <div className="space-y-6"><PageHeader eyebrow="Personal workspace" title="My Library" description="Search, organize, favorite, reopen, download, print, annotate, and manage your saved de-identified AdaptSW resources." /><MyLibrary /></div>;
}
