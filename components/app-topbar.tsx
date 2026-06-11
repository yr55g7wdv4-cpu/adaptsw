import Link from "next/link";
import { Bell, CircleHelp, Megaphone, UserRound } from "lucide-react";
import { DashboardSearch } from "@/components/dashboard-search";

export function AppTopbar() {
  return <header className="mb-5 flex flex-col gap-3 rounded-lg border border-clinical-line bg-white p-3 shadow-soft md:flex-row md:items-center md:justify-between">
    <DashboardSearch compact />
    <nav className="flex items-center justify-end gap-1" aria-label="Account utilities">
      <TopLink href="/my-library" label="Notifications" icon={Bell} hideLabel badge="3" />
      <TopLink href="/professional-development-center" label="Updates" icon={Megaphone} hideLabel />
      <TopLink href="/social-work-knowledge-center" label="Help" icon={CircleHelp} hideLabel />
      <Link href="/settings" className="focus-ring ml-1 inline-flex items-center gap-2 rounded-lg border border-clinical-line px-3 py-2 text-sm font-bold text-navy-900 hover:bg-purple-50"><span className="flex h-7 w-7 items-center justify-center rounded-lg bg-navy-900 text-white"><UserRound className="h-4 w-4" /></span><span className="hidden xl:inline">Account</span></Link>
    </nav>
  </header>;
}

function TopLink({ href, label, icon: Icon, badge, hideLabel }: { href: string; label: string; icon: typeof Bell; badge?: string; hideLabel?: boolean }) {
  return <Link href={href} aria-label={label} title={label} className="focus-ring relative inline-flex items-center gap-2 rounded-lg p-2.5 text-clinical-ink/65 hover:bg-purple-50 hover:text-purple-800"><Icon className="h-5 w-5" /><span className={hideLabel ? "hidden xl:inline" : ""}>{label}</span>{badge ? <span className="absolute right-1 top-1 flex h-4 min-w-4 items-center justify-center rounded-full bg-purple-700 px-1 text-[9px] font-black text-white">{badge}</span> : null}</Link>;
}
