"use client";

import { Search } from "lucide-react";
import { useMemo, useState } from "react";

export type BankCard = {
  title: string;
  category: string;
  tags: string[];
  sections: { heading: string; items: string[] }[];
};

export function SearchableResourceBank({
  title,
  description,
  filters,
  cards,
  disclaimer
}: {
  title: string;
  description: string;
  filters: string[];
  cards: BankCard[];
  disclaimer: string;
}) {
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("All");

  const filteredCards = useMemo(() => {
    const query = search.trim().toLowerCase();
    return cards.filter((card) => {
      const haystack = `${card.title} ${card.category} ${card.tags.join(" ")} ${card.sections.flatMap((section) => section.items).join(" ")}`.toLowerCase();
      return (!query || haystack.includes(query)) && (filter === "All" || card.tags.includes(filter) || card.category === filter);
    });
  }, [cards, filter, search]);

  return (
    <div className="space-y-6">
      <section className="rounded-md border border-clinical-line bg-white p-5 shadow-soft">
        <h2 className="text-xl font-black text-navy-900">{title}</h2>
        <p className="mt-2 max-w-3xl text-sm leading-6 text-clinical-ink/70">{description}</p>
        <div className="mt-5 grid gap-3 lg:grid-cols-[1.5fr_0.8fr]">
          <label className="relative block">
            <Search className="pointer-events-none absolute left-4 top-3.5 h-4 w-4 text-clinical-ink/55" />
            <input className="focus-ring w-full rounded-md border border-clinical-line py-3 pl-10 pr-3 text-sm" placeholder="Search..." value={search} onChange={(event) => setSearch(event.target.value)} />
          </label>
          <select className="focus-ring rounded-md border border-clinical-line px-3 py-3 text-sm" value={filter} onChange={(event) => setFilter(event.target.value)}>
            {["All", ...filters].map((item) => <option key={item}>{item}</option>)}
          </select>
        </div>
      </section>

      <section className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
        {filteredCards.map((card) => (
          <article key={card.title} className="rounded-md border border-clinical-line bg-white p-5 shadow-soft">
            <p className="text-xs font-bold uppercase tracking-wide text-purple-700">{card.category}</p>
            <h3 className="mt-2 text-lg font-black text-navy-900">{card.title}</h3>
            <div className="mt-3 flex flex-wrap gap-2">
              {card.tags.slice(0, 4).map((tag) => <span key={tag} className="rounded-md bg-purple-50 px-2 py-1 text-xs font-bold text-purple-800">{tag}</span>)}
            </div>
            <div className="mt-4 space-y-4">
              {card.sections.map((section) => (
                <section key={section.heading}>
                  <h4 className="text-sm font-bold text-navy-900">{section.heading}</h4>
                  <ul className="mt-2 space-y-1 text-sm leading-6 text-clinical-ink/70">
                    {section.items.map((item) => <li key={item}>- {item}</li>)}
                  </ul>
                </section>
              ))}
            </div>
          </article>
        ))}
      </section>

      <p className="rounded-md border border-amber-200 bg-amber-50 p-4 text-sm font-medium leading-6 text-amber-950">{disclaimer}</p>
    </div>
  );
}
