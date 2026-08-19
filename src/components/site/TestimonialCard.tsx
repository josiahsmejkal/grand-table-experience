import { Star, Quote } from "lucide-react";
import type { Testimonial } from "@/data/testimonials";

export function TestimonialCard({ testimonial }: { testimonial: Testimonial }) {
  return (
    <figure className="luxe-card flex h-full flex-col gap-6 p-8">
      <Quote className="h-7 w-7 text-gold" aria-hidden="true" />
      <blockquote className="font-display text-lg leading-relaxed text-foreground/90">
        “{testimonial.quote}”
      </blockquote>
      <div
        className="flex items-center gap-1"
        aria-label={`${testimonial.rating} out of 5 stars`}
      >
        {Array.from({ length: testimonial.rating }).map((_, i) => (
          <Star key={i} className="h-4 w-4 fill-gold text-gold" aria-hidden="true" />
        ))}
      </div>
      <figcaption className="mt-auto flex min-w-0 items-center gap-4">
        <span className="grid h-12 w-12 shrink-0 place-items-center rounded-full border border-gold/50 font-display text-sm text-gold">
          {testimonial.initials}
        </span>
        <span className="min-w-0">
          <span className="block truncate font-medium">{testimonial.name}</span>
          <span className="block truncate text-sm text-muted-foreground">
            {testimonial.role}
          </span>
        </span>
      </figcaption>
    </figure>
  );
}
