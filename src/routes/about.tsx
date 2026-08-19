import { createFileRoute, Link } from "@tanstack/react-router";
import { Award, Flame, Leaf, Sparkles } from "lucide-react";

import interior from "@/assets/interior.jpg";
import kitchen from "@/assets/kitchen.jpg";
import guests from "@/assets/guests.jpg";
import { PageHero } from "@/components/site/PageHero";
import { Reveal } from "@/components/site/Reveal";
import { SectionHeading } from "@/components/site/SectionHeading";

export const Route = createFileRoute("/about")({
  component: About,
  head: () => ({
    meta: [
      { title: "About Luxor | Our Story & Dining Philosophy" },
      {
        name: "description",
        content:
          "Twenty-two years of contemporary fine dining. Discover the Luxor story, our awards, our team and the philosophy behind every plate.",
      },
      { property: "og:title", content: "About Luxor | Our Story & Dining Philosophy" },
      {
        property: "og:description",
        content: "Twenty-two years of contemporary fine dining in San Francisco.",
      },
      { property: "og:url", content: "/about" },
      { property: "og:type", content: "article" },
    ],
    links: [{ rel: "canonical", href: "/about" }],
  }),
});

const stats = [
  { value: "22", label: "Years of service" },
  { value: "3", label: "National awards" },
  { value: "1,200", label: "Cellar labels" },
  { value: "40", label: "Team members" },
];

const awards = [
  { year: "2025", title: "Restaurant of the Year", body: "West Coast Culinary Guild" },
  { year: "2024", title: "Best Tasting Menu", body: "Pacific Dining Awards" },
  { year: "2022", title: "Wine List of Distinction", body: "Cellar & Vine Institute" },
  { year: "2019", title: "Service Excellence", body: "Hospitality Circle" },
];

const philosophy = [
  { icon: Leaf, title: "Sourced, not shipped", copy: "Ninety percent of produce travels under 120 miles." },
  { icon: Flame, title: "Fire and patience", copy: "Binchotan grills, 60-day dry ageing, nothing rushed." },
  { icon: Sparkles, title: "Quiet luxury", copy: "Precision without pretence — warmth is the final ingredient." },
];

function About() {
  return (
    <>
      <PageHero
        eyebrow="Our Story"
        title="Two decades in pursuit of one perfect evening"
        description="Luxor opened in 2004 with nine tables and a single wood-fired oven. The obsession has not changed."
        image={interior}
      />

      <section className="mx-auto max-w-6xl px-5 py-20 sm:px-8">
        <div className="grid gap-12 lg:grid-cols-2 lg:items-center">
          <Reveal>
            <img
              src={kitchen}
              alt="Chefs at work in the Luxor kitchen"
              width={1200}
              height={900}
              loading="lazy"
              className="w-full rounded-sm border border-border object-cover"
            />
          </Reveal>
          <Reveal delay={0.1}>
            <p className="eyebrow">The Beginning</p>
            <h2 className="mt-4 text-3xl font-semibold sm:text-4xl">From nine tables to a landmark</h2>
            <div className="mt-6 space-y-5 text-muted-foreground">
              <p>
                Founded by Elise Marchand and her brother Théo, Luxor began as a neighbourhood
                dining room on Nob Hill. The first menu had six dishes. Guests queued anyway.
              </p>
              <p>
                Today the kitchen brigade numbers eighteen, the cellar holds twelve hundred labels,
                and the dining room seats sixty-four — but the founding rule is unchanged: cook only
                what you would proudly serve at your own table.
              </p>
              <p>
                Our tasting menu is rewritten each season in collaboration with growers, foragers and
                fishermen we have worked with for over a decade.
              </p>
            </div>
            <Link to="/specials" className="btn-ghost-gold mt-8">
              Meet the Chef
            </Link>
          </Reveal>
        </div>
      </section>

      <section className="border-y border-border bg-surface/50 py-16">
        <dl className="mx-auto grid max-w-6xl grid-cols-2 gap-10 px-5 sm:px-8 lg:grid-cols-4">
          {stats.map((s, i) => (
            <Reveal key={s.label} delay={i * 0.08} className="text-center">
              <dt className="sr-only">{s.label}</dt>
              <dd>
                <span className="block font-display text-4xl text-gradient-gold sm:text-5xl">
                  {s.value}
                </span>
                <span className="mt-3 block text-xs tracking-[0.24em] text-muted-foreground uppercase">
                  {s.label}
                </span>
              </dd>
            </Reveal>
          ))}
        </dl>
      </section>

      <section className="mx-auto max-w-6xl px-5 py-24 sm:px-8">
        <SectionHeading
          eyebrow="Philosophy"
          title="How we think about dinner"
          description="Three principles govern everything that leaves the pass."
        />
        <div className="mt-14 grid gap-8 md:grid-cols-3">
          {philosophy.map(({ icon: Icon, title, copy }, i) => (
            <Reveal key={title} delay={i * 0.1}>
              <article className="luxe-card h-full p-8">
                <Icon className="h-7 w-7 text-gold" aria-hidden="true" />
                <h3 className="mt-5 text-xl font-semibold">{title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{copy}</p>
              </article>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="bg-surface/50 py-24">
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <SectionHeading eyebrow="Recognition" title="Awards & achievements" />
          <ul className="mt-14 grid gap-6 sm:grid-cols-2">
            {awards.map((a, i) => (
              <Reveal key={a.title} delay={i * 0.08}>
                <li className="luxe-card flex items-start gap-5 p-7">
                  <Award className="mt-1 h-6 w-6 shrink-0 text-gold" aria-hidden="true" />
                  <div className="min-w-0">
                    <span className="text-xs tracking-[0.24em] text-gold uppercase">{a.year}</span>
                    <h3 className="mt-2 text-lg font-semibold">{a.title}</h3>
                    <p className="text-sm text-muted-foreground">{a.body}</p>
                  </div>
                </li>
              </Reveal>
            ))}
          </ul>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-5 py-24 sm:px-8">
        <Reveal>
          <img
            src={guests}
            alt="Guests toasting at a candlelit table in the Luxor dining room"
            width={1200}
            height={900}
            loading="lazy"
            className="w-full rounded-sm border border-border object-cover"
          />
        </Reveal>
      </section>
    </>
  );
}
