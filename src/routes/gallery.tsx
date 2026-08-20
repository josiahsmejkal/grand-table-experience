import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { X } from "lucide-react";

import interior from "@/assets/interior.jpg";
import kitchen from "@/assets/kitchen.jpg";
import guests from "@/assets/guests.jpg";
import chef from "@/assets/chef.jpg";
import steak from "@/assets/dish-steak.jpg";
import seafood from "@/assets/dish-seafood.jpg";
import dessert from "@/assets/dish-dessert.jpg";
import pasta from "@/assets/dish-pasta.jpg";
import { PageHero } from "@/components/site/PageHero";
import { Reveal } from "@/components/site/Reveal";

export const Route = createFileRoute("/gallery")({
  component: Gallery,
  head: () => ({
    meta: [
      { title: "Gallery | Inside the Luxor Dining Room" },
      {
        name: "description",
        content:
          "A visual tour of Luxor: the candlelit dining room, the open kitchen, our team and the plates that define each season.",
      },
      { property: "og:title", content: "Gallery | Inside the Luxor Dining Room" },
      {
        property: "og:description",
        content: "A visual tour of the Luxor dining room, kitchen and signature plates.",
      },
      { property: "og:url", content: "/gallery" },
      { property: "og:type", content: "website" },
    ],
    links: [{ rel: "canonical", href: "/gallery" }],
  }),
});

const images = [
  { src: interior, alt: "The candlelit main dining room at Luxor" },
  { src: steak, alt: "Dry-aged ribeye plated with jus" },
  { src: kitchen, alt: "The open kitchen mid-service" },
  { src: seafood, alt: "Seafood course with shellfish bisque" },
  { src: guests, alt: "Guests dining at Luxor" },
  { src: dessert, alt: "Plated dessert with gold leaf" },
  { src: chef, alt: "Head chef finishing a dish at the pass" },
  { src: pasta, alt: "Handmade pasta with black truffle" },
];

function Gallery() {
  const [open, setOpen] = useState<number | null>(null);
  const active = open === null ? null : images[open];

  return (
    <>
      <PageHero
        eyebrow="Gallery"
        title="An evening, in frames"
        description="Photographed across a single service — from mise en place to the last dessert."
        image={guests}
      />

      <section className="mx-auto max-w-6xl px-5 py-24 sm:px-8">
        <div className="columns-1 gap-6 sm:columns-2 lg:columns-3">
          {images.map((img, i) => (
            <Reveal key={img.alt} delay={(i % 3) * 0.08} className="mb-6 break-inside-avoid">
              <button
                type="button"
                onClick={() => setOpen(i)}
                className="group block w-full overflow-hidden rounded-sm border border-border"
              >
                <img
                  src={img.src}
                  alt={img.alt}
                  loading="lazy"
                  decoding="async"
                  className="w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                />
              </button>
            </Reveal>
          ))}
        </div>
      </section>

      {active ? (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={active.alt}
          className="fixed inset-0 z-[70] grid place-items-center bg-background/95 p-6"
          onClick={() => setOpen(null)}
        >
          <button
            type="button"
            aria-label="Close image"
            onClick={() => setOpen(null)}
            className="absolute top-6 right-6 text-gold"
          >
            <X className="h-7 w-7" />
          </button>
          <img
            src={active.src}
            alt={active.alt}
            className="max-h-[85vh] w-auto max-w-full rounded-sm border border-gold/40 object-contain"
          />
        </div>
      ) : null}
    </>
  );
}
