import { createFileRoute, Link } from "@tanstack/react-router";
import { CalendarDays, Users, Wine } from "lucide-react";

import guests from "@/assets/guests.jpg";
import { PageHero } from "@/components/site/PageHero";
import { Reveal } from "@/components/site/Reveal";
import { SectionHeading } from "@/components/site/SectionHeading";

export const Route = createFileRoute("/events")({
  component: Events,
  head: () => ({
    meta: [
      { title: "Private Events & Dining | Luxor" },
      {
        name: "description",
        content:
          "Private dining rooms, full buy-outs, wine dinners and celebrations for 2 to 120 guests at Luxor in San Francisco.",
      },
      { property: "og:title", content: "Private Events & Dining | Luxor" },
      {
        property: "og:description",
        content: "Private rooms, buy-outs and wine dinners for 2 to 120 guests.",
      },
      { property: "og:url", content: "/events" },
      { property: "og:type", content: "website" },
    ],
    links: [{ rel: "canonical", href: "/events" }],
  }),
});

const spaces = [
  { icon: Users, title: "The Marlowe Room", capacity: "Up to 24 seated", copy: "A private room with its own cellar wall and dedicated service team." },
  { icon: Wine, title: "The Cellar", capacity: "Up to 12 seated", copy: "Surrounded by 1,200 labels, ideal for tastings and board dinners." },
  { icon: CalendarDays, title: "Full Buy-out", capacity: "Up to 120 guests", copy: "The entire restaurant, kitchen and terrace for an evening." },
];

const upcoming = [
  { date: "12 Sep", title: "Burgundy & Fire", copy: "Five courses paired with six Côte de Nuits vintages." },
  { date: "04 Oct", title: "Harvest Table", copy: "A communal dinner with the growers who supply our kitchen." },
  { date: "21 Nov", title: "Truffle Season Opening", copy: "Alba white truffle shaved tableside across four courses." },
];

function Events() {
  return (
    <>
      <PageHero
        eyebrow="Events"
        title="Occasions worth the room"
        description="Private dining, wine dinners and full buy-outs, planned end to end by our events team."
        image={guests}
      />

      <section className="mx-auto max-w-6xl px-5 py-24 sm:px-8">
        <SectionHeading eyebrow="Spaces" title="Three private settings" />
        <div className="mt-14 grid gap-8 md:grid-cols-3">
          {spaces.map(({ icon: Icon, title, capacity, copy }, i) => (
            <Reveal key={title} delay={i * 0.1}>
              <article className="luxe-card flex h-full flex-col p-8">
                <span className="grid h-11 w-11 place-items-center rounded-sm border border-gold/40 text-gold">
                  <Icon className="h-5 w-5" aria-hidden="true" />
                </span>
                <h3 className="mt-6 text-xl font-semibold">{title}</h3>
                <p className="mt-2 text-sm text-gold">{capacity}</p>
                <p className="mt-4 text-sm leading-relaxed text-muted-foreground">{copy}</p>
              </article>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="bg-surface/50 py-24">
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <SectionHeading eyebrow="Calendar" title="Upcoming at Luxor" />
          <ul className="mx-auto mt-14 max-w-3xl divide-y divide-border border-y border-border">
            {upcoming.map((e, i) => (
              <li key={e.title}>
                <Reveal delay={i * 0.08} className="grid gap-2 py-7 sm:grid-cols-[7rem_1fr]">
                  <p className="font-display text-xl text-gold">{e.date}</p>
                  <div>
                    <h3 className="text-lg font-semibold">{e.title}</h3>
                    <p className="mt-1 text-sm text-muted-foreground">{e.copy}</p>
                  </div>
                </Reveal>
              </li>
            ))}
          </ul>
          <Reveal className="mt-12 text-center">
            <Link to="/contact" className="btn-gold">
              Enquire About an Event
            </Link>
          </Reveal>
        </div>
      </section>
    </>
  );
}
