import { createFileRoute, Link } from "@tanstack/react-router";
import { motion, useScroll, useTransform } from "motion/react";
import { useRef } from "react";
import { ArrowRight, Award, Clock, UtensilsCrossed } from "lucide-react";

import hero from "@/assets/hero.jpg";
import heroVideo from "@/assets/hero-video.mp4.asset.json";
import interior from "@/assets/interior.jpg";
import steak from "@/assets/dish-steak.jpg";
import seafood from "@/assets/dish-seafood.jpg";
import dessert from "@/assets/dish-dessert.jpg";
import { Reveal } from "@/components/site/Reveal";
import { SectionHeading } from "@/components/site/SectionHeading";
import { MenuCard } from "@/components/site/MenuCard";
import { TestimonialCard } from "@/components/site/TestimonialCard";
import { menu } from "@/data/menu";
import { testimonials } from "@/data/testimonials";

export const Route = createFileRoute("/")({
  component: Home,
  head: () => ({
    meta: [
      { title: "Luxor | An Unforgettable Fine Dining Experience" },
      {
        name: "description",
        content:
          "Crafted with passion, served with perfection. Reserve your table at Luxor — contemporary fine dining, seasonal tasting menus and a world-class cellar.",
      },
      { property: "og:title", content: "Luxor | An Unforgettable Fine Dining Experience" },
      {
        property: "og:description",
        content: "Crafted with passion, served with perfection. Reserve your table at Luxor.",
      },
      { property: "og:url", content: "/" },
    ],
    links: [{ rel: "canonical", href: "/" }],
  }),
});

const highlights = [
  { icon: Award, title: "3 Culinary Awards", copy: "Recognised nationally for tasting menu excellence." },
  { icon: UtensilsCrossed, title: "Seasonal Menus", copy: "Rewritten four times a year with local growers." },
  { icon: Clock, title: "22 Years", copy: "Two decades of hospitality, one obsession: the guest." },
];

function Home() {
  const heroRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  });
  const y = useTransform(scrollYProgress, [0, 1], ["0%", "22%"]);
  const scale = useTransform(scrollYProgress, [0, 1], [1, 1.12]);
  const fade = useTransform(scrollYProgress, [0, 0.8], [1, 0]);

  const signature = menu
    .flatMap((category) => category.items)
    .filter((item) => item.popular)
    .slice(0, 3);

  return (
    <>
      <section ref={heroRef} className="relative isolate flex min-h-screen items-center overflow-hidden">
        <motion.video
          src={heroVideo.url}
          poster={hero}
          autoPlay
          muted
          loop
          playsInline
          preload="metadata"
          aria-label="Chefs at work in the Luxor kitchen"
          style={{ y, scale }}
          className="absolute inset-0 -z-20 h-full w-full object-cover"
        />
        <div
          className="absolute inset-0 -z-10 bg-gradient-to-b from-background/90 via-background/60 to-background"
          aria-hidden="true"
        />

        {[steak, seafood, dessert].map((img, i) => (
          <motion.img
            key={i}
            src={img}
            alt=""
            aria-hidden="true"
            loading="lazy"
            className={`animate-float pointer-events-none absolute hidden rounded-sm border border-gold/30 object-cover shadow-[var(--shadow-luxe)] xl:block ${
              [
                "top-28 right-16 h-36 w-36",
                "right-40 bottom-40 h-28 w-28",
                "top-1/2 left-12 h-32 w-32",
              ][i]
            }`}
            style={{ animationDelay: `${i * 1.4}s`, opacity: 0.85 }}
          />
        ))}

        <motion.div style={{ opacity: fade }} className="mx-auto w-full max-w-6xl px-5 py-32 text-center sm:px-8">
          <motion.p
            className="eyebrow"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            Est. 2004 · San Francisco
          </motion.p>
          <motion.h1
            className="mx-auto mt-6 max-w-4xl text-4xl leading-[1.1] font-semibold sm:text-6xl md:text-7xl"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.15 }}
          >
            An <span className="text-gradient-gold">Unforgettable</span> Fine Dining Experience
          </motion.h1>
          <motion.p
            className="mx-auto mt-6 max-w-xl text-lg text-muted-foreground"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.3 }}
          >
            Crafted with passion, served with perfection.
          </motion.p>
          <motion.div
            className="mt-10 flex flex-wrap justify-center gap-4"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.45 }}
          >
            <Link to="/reservations" className="btn-gold">
              Reserve a Table <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
            <Link to="/menu" className="btn-ghost-gold">
              Explore Menu
            </Link>
          </motion.div>
        </motion.div>
      </section>

      <section className="mx-auto max-w-6xl px-5 py-24 sm:px-8">
        <div className="grid gap-12 lg:grid-cols-2 lg:items-center">
          <Reveal>
            <img
              src={interior}
              alt="The candlelit dining room at Luxor"
              width={1408}
              height={1008}
              loading="lazy"
              className="w-full rounded-sm border border-border object-cover"
            />
          </Reveal>
          <div>
            <SectionHeading
              align="left"
              eyebrow="Our Story"
              title="Where craft meets ceremony"
              description="Every evening at Luxor begins the same way: a quiet dining room, a team of forty, and produce that arrived hours earlier. What follows is a seven-course narrative told through fire, patience and restraint."
            />
            <Reveal delay={0.15} className="mt-10 space-y-6">
              {highlights.map(({ icon: Icon, title, copy }) => (
                <div key={title} className="flex gap-4">
                  <span className="grid h-11 w-11 shrink-0 place-items-center rounded-sm border border-gold/40 text-gold">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <div className="min-w-0">
                    <h3 className="text-lg font-semibold">{title}</h3>
                    <p className="text-sm text-muted-foreground">{copy}</p>
                  </div>
                </div>
              ))}
              <Link to="/about" className="btn-ghost-gold mt-2">
                Discover Luxor
              </Link>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="bg-surface/50 py-24">
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <SectionHeading
            eyebrow="Signature Plates"
            title="Dishes that define us"
            description="A glimpse of the à la carte selection. The full menu changes with the season."
          />
          <div className="mt-14 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {signature.map((item, i) => (
              <Reveal key={item.id} delay={i * 0.1}>
                <MenuCard item={item} />
              </Reveal>
            ))}
          </div>
          <Reveal className="mt-12 text-center">
            <Link to="/menu" className="btn-gold">
              View Full Menu
            </Link>
          </Reveal>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-5 py-24 sm:px-8">
        <SectionHeading
          eyebrow="Guest Voices"
          title="Loved by those who know"
        />
        <div className="mt-14 grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {testimonials.slice(0, 3).map((t, i) => (
            <Reveal key={t.id} delay={i * 0.1}>
              <TestimonialCard testimonial={t} />
            </Reveal>
          ))}
        </div>
      </section>

      <section className="relative isolate overflow-hidden py-28">
        <img
          src={interior}
          alt=""
          aria-hidden="true"
          loading="lazy"
          className="absolute inset-0 -z-10 h-full w-full object-cover opacity-30"
        />
        <div className="absolute inset-0 -z-10 bg-background/70" aria-hidden="true" />
        <Reveal className="mx-auto max-w-2xl px-5 text-center sm:px-8">
          <h2 className="text-3xl font-semibold sm:text-5xl">Your table is waiting</h2>
          <p className="mt-5 text-muted-foreground">
            Reservations open sixty days in advance. Private dining and full buy-outs available.
          </p>
          <div className="mt-9 flex flex-wrap justify-center gap-4">
            <Link to="/reservations" className="btn-gold">
              Reserve a Table
            </Link>
            <Link to="/contact" className="btn-ghost-gold">
              Contact Us
            </Link>
          </div>
        </Reveal>
      </section>
    </>
  );
}
