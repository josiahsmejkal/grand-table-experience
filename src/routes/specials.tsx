import { createFileRoute, Link } from "@tanstack/react-router";

import chef from "@/assets/chef.jpg";
import { PageHero } from "@/components/site/PageHero";
import { Reveal } from "@/components/site/Reveal";
import { SectionHeading } from "@/components/site/SectionHeading";
import { MenuCard } from "@/components/site/MenuCard";
import { menu } from "@/data/menu";

export const Route = createFileRoute("/specials")({
  component: Specials,
  head: () => ({
    meta: [
      { title: "Chef's Specials | Luxor Tasting Menus" },
      {
        name: "description",
        content:
          "Seven-course tasting menus, chef's table seatings and limited seasonal plates available only at Luxor this season.",
      },
      { property: "og:title", content: "Chef's Specials | Luxor Tasting Menus" },
      {
        property: "og:description",
        content: "Seven-course tasting menus and limited seasonal plates at Luxor.",
      },
      { property: "og:url", content: "/specials" },
      { property: "og:type", content: "website" },
    ],
    links: [{ rel: "canonical", href: "/specials" }],
  }),
});

const tastings = [
  {
    name: "Le Parcours",
    price: "$245",
    courses: "7 courses",
    copy: "Our signature journey through fire, sea and cellar. Optional pairing $145.",
  },
  {
    name: "Jardin",
    price: "$195",
    courses: "6 courses, vegetarian",
    copy: "A plant-led menu built entirely from growers within 120 miles.",
  },
  {
    name: "Chef's Table",
    price: "$395",
    courses: "10 courses, 6 seats",
    copy: "Counter seating beside the pass, narrated course by course by the kitchen.",
  },
];

function Specials() {
  const featured = menu.flatMap((c) => c.items).filter((i) => i.popular).slice(0, 3);

  return (
    <>
      <PageHero
        eyebrow="Chef's Specials"
        title="Limited plates, written this week"
        description="Small-run dishes and tasting journeys that exist only while the produce does."
        image={chef}
      />

      <section className="mx-auto max-w-6xl px-5 py-24 sm:px-8">
        <SectionHeading
          eyebrow="Tasting Menus"
          title="Three ways to spend an evening"
          description="All tasting menus are served to the entire table and require 24 hours' notice for dietary changes."
        />
        <div className="mt-14 grid gap-8 md:grid-cols-3">
          {tastings.map((t, i) => (
            <Reveal key={t.name} delay={i * 0.1}>
              <article className="luxe-card flex h-full flex-col p-8">
                <p className="eyebrow">{t.courses}</p>
                <h3 className="mt-4 font-display text-2xl font-semibold">{t.name}</h3>
                <p className="mt-3 font-display text-3xl text-gold">{t.price}</p>
                <p className="mt-4 text-sm leading-relaxed text-muted-foreground">{t.copy}</p>
                <Link to="/reservations" className="btn-ghost-gold mt-8">
                  Reserve
                </Link>
              </article>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="bg-surface/50 py-24">
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <SectionHeading eyebrow="This Week" title="Plates on rotation" />
          <div className="mt-14 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {featured.map((item, i) => (
              <Reveal key={item.id} delay={i * 0.1}>
                <MenuCard item={item} />
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
