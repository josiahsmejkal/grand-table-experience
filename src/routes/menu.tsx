import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";

import steak from "@/assets/dish-steak.jpg";
import { PageHero } from "@/components/site/PageHero";
import { Reveal } from "@/components/site/Reveal";
import { MenuCard } from "@/components/site/MenuCard";
import { menu } from "@/data/menu";

export const Route = createFileRoute("/menu")({
  component: MenuPage,
  head: () => ({
    meta: [
      { title: "Menu | Luxor Fine Dining San Francisco" },
      {
        name: "description",
        content:
          "Explore the Luxor menu: starters, seafood, dry-aged steaks, handmade pasta, desserts and a 1,200-label cellar. Seasonal and changing quarterly.",
      },
      { property: "og:title", content: "Menu | Luxor Fine Dining" },
      {
        property: "og:description",
        content: "Seasonal starters, seafood, dry-aged steaks, pasta, desserts and wine at Luxor.",
      },
      { property: "og:url", content: "/menu" },
      { property: "og:type", content: "website" },
    ],
    links: [{ rel: "canonical", href: "/menu" }],
  }),
});

function MenuPage() {
  const [active, setActive] = useState<string>("all");
  const categories = active === "all" ? menu : menu.filter((c) => c.id === active);

  return (
    <>
      <PageHero
        eyebrow="The Menu"
        title="A season, plated"
        description="Rewritten four times a year alongside our growers, fishers and cellar master."
        image={steak}
      />

      <section className="mx-auto max-w-6xl px-5 py-20 sm:px-8">
        <div className="flex flex-wrap justify-center gap-3">
          {[{ id: "all", name: "All" }, ...menu].map((c) => (
            <button
              key={c.id}
              onClick={() => setActive(c.id)}
              aria-pressed={active === c.id}
              className={`rounded-sm border px-4 py-2 text-[0.7rem] font-semibold tracking-[0.18em] uppercase transition-colors ${
                active === c.id
                  ? "border-gold bg-gold text-primary-foreground"
                  : "border-border text-muted-foreground hover:text-gold"
              }`}
            >
              {c.name}
            </button>
          ))}
        </div>

        {categories.map((category) => (
          <div key={category.id} className="mt-20 first:mt-16">
            <Reveal>
              <p className="eyebrow">{category.name}</p>
              <h2 className="mt-3 text-2xl font-semibold sm:text-3xl">{category.blurb}</h2>
              <div className="mt-6 h-px w-24 bg-gold/70" aria-hidden="true" />
            </Reveal>
            <div className="mt-10 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
              {category.items.map((item, i) => (
                <Reveal key={item.id} delay={i * 0.07}>
                  <MenuCard item={item} />
                </Reveal>
              ))}
            </div>
          </div>
        ))}
      </section>
    </>
  );
}
