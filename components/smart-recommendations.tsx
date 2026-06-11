import Link from "next/link";
import { ArrowRight, Sparkles } from "lucide-react";

type Recommendation = {
  href: string;
  label: string;
  description: string;
};

export function SmartRecommendations({
  title = "Recommended Next Tools",
  items
}: {
  title?: string;
  items: Recommendation[];
}) {
  return (
    <section className="mt-6 rounded-md border border-purple-100 bg-purple-50/70 p-5 shadow-soft">
      <div className="flex items-center gap-2">
        <Sparkles className="h-4 w-4 text-purple-700" />
        <h2 className="text-base font-semibold text-navy-900">{title}</h2>
      </div>
      <div className="mt-4 grid gap-3 md:grid-cols-2 xl:grid-cols-4">
        {items.map((item) => (
          <Link key={`${item.href}-${item.label}`} href={item.href} className="focus-ring rounded-md border border-purple-100 bg-white p-4 text-sm shadow-sm hover:border-purple-200 hover:bg-white/90">
            <span className="flex items-center justify-between gap-3 font-semibold text-navy-900">
              {item.label}
              <ArrowRight className="h-4 w-4 text-purple-700" />
            </span>
            <span className="mt-2 block leading-5 text-clinical-ink/65">{item.description}</span>
          </Link>
        ))}
      </div>
    </section>
  );
}
