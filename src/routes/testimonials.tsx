import { createFileRoute, Link } from "@tanstack/react-router";

import interior from "@/assets/interior.jpg";
import { PageHero } from "@/components/site/PageHero";
import { Reveal } from "@/components/site/Reveal";
import { SectionHeading } from "@/components/site/SectionHeading";
import { TestimonialCard } from "@/components/site/TestimonialCard";
import { testimonials } from "@/data/testimonials";

export const Route = createFileRoute("/testimonials")({
  component: Testimonials,
  head: () => ({
    meta: [
      { title: "Guest Reviews & Testimonials | Luxor" },
      {
        name: "description",
        content:
          "Read what critics and regulars say about dining at Luxor — service, tasting menus and the cellar, in their own words.",
      },
      { property: "og:title", content: "Guest Reviews & Testimonials | Luxor" },
      {
        property: "og:description",
        content: "What critics and regular guests say about dining at Luxor.",
      },
      { property: "og:url", content: "/testimonials" },
      { property: "og:type", content: "website" },
    ],
    links: [{ rel: "canonical", href: "/testimonials" }],
  }),
});

function Testimonials() {
  return (
    <>
      <PageHero
        eyebrow="Guest Voices"
        title="In their own words"
        description="Twenty-two years of evenings, remembered by the people who spent them here."
        image={interior}
      />

      <section className="mx-auto max-w-6xl px-5 py-24 sm:px-8">
        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {testimonials.map((t, i) => (
            <Reveal key={t.id} delay={(i % 3) * 0.1}>
              <TestimonialCard testimonial={t} />
            </Reveal>
          ))}
        </div>

        <SectionHeading
          eyebrow="Join Them"
          title="Reserve your evening"
          description="Tables open sixty days in advance and are released daily at 9:00 AM."
        />
        <Reveal className="mt-10 text-center">
          <Link to="/reservations" className="btn-gold">
            Reserve a Table
          </Link>
        </Reveal>
      </section>
    </>
  );
}
