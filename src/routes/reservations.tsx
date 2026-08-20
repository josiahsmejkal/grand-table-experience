import { createFileRoute } from "@tanstack/react-router";
import { useState, type FormEvent } from "react";
import { toast } from "sonner";

import interior from "@/assets/interior.jpg";
import { PageHero } from "@/components/site/PageHero";
import { Reveal } from "@/components/site/Reveal";
import { site } from "@/data/site";

export const Route = createFileRoute("/reservations")({
  component: Reservations,
  head: () => ({
    meta: [
      { title: "Reserve a Table | Luxor Fine Dining" },
      {
        name: "description",
        content:
          "Book your table at Luxor in San Francisco. Reservations open sixty days in advance for dinner, lunch and the chef's table.",
      },
      { property: "og:title", content: "Reserve a Table | Luxor Fine Dining" },
      {
        property: "og:description",
        content: "Book your table at Luxor — dinner, lunch and chef's table seatings.",
      },
      { property: "og:url", content: "/reservations" },
      { property: "og:type", content: "website" },
    ],
    links: [{ rel: "canonical", href: "/reservations" }],
  }),
});

const times = ["5:30 PM", "6:00 PM", "6:30 PM", "7:00 PM", "7:30 PM", "8:00 PM", "8:30 PM", "9:00 PM"];

interface Errors {
  name?: string;
  email?: string;
  phone?: string;
  date?: string;
  time?: string;
}

const fieldClass =
  "mt-2 w-full rounded-sm border border-border bg-surface px-4 py-3 text-sm text-foreground outline-none transition-colors focus:border-gold";

function Reservations() {
  const [errors, setErrors] = useState<Errors>({});
  const [sent, setSent] = useState(false);

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const get = (k: string) => String(data.get(k) ?? "").trim();
    const next: Errors = {};

    if (get("name").length < 2) next.name = "Please enter your full name.";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(get("email"))) next.email = "Enter a valid email address.";
    if (get("phone").replace(/\D/g, "").length < 7) next.phone = "Enter a reachable phone number.";
    if (!get("date")) next.date = "Choose a date.";
    else if (get("date") < new Date().toISOString().slice(0, 10)) next.date = "Choose a future date.";
    if (!get("time")) next.time = "Choose a seating time.";

    setErrors(next);
    if (Object.keys(next).length > 0) {
      toast.error("Please correct the highlighted fields.");
      return;
    }

    setSent(true);
    toast.success("Reservation request received — we'll confirm by email within 2 hours.");
    e.currentTarget.reset();
  }

  return (
    <>
      <PageHero
        eyebrow="Reservations"
        title="Your table is waiting"
        description="Tables are released sixty days ahead at 9:00 AM. Parties of seven or more, please call us."
        image={interior}
      />

      <section className="mx-auto max-w-6xl px-5 py-24 sm:px-8">
        <div className="grid gap-14 lg:grid-cols-[1.2fr_0.8fr]">
          <Reveal>
            <form onSubmit={handleSubmit} noValidate className="luxe-card p-8 sm:p-10">
              <h2 className="text-2xl font-semibold">Request a reservation</h2>
              <div className="mt-8 grid gap-6 sm:grid-cols-2">
                <div className="sm:col-span-2">
                  <label htmlFor="name" className="text-xs tracking-[0.2em] text-muted-foreground uppercase">
                    Full name
                  </label>
                  <input id="name" name="name" className={fieldClass} autoComplete="name" />
                  {errors.name ? <p className="mt-2 text-xs text-destructive">{errors.name}</p> : null}
                </div>
                <div>
                  <label htmlFor="email" className="text-xs tracking-[0.2em] text-muted-foreground uppercase">
                    Email
                  </label>
                  <input id="email" name="email" type="email" className={fieldClass} autoComplete="email" />
                  {errors.email ? <p className="mt-2 text-xs text-destructive">{errors.email}</p> : null}
                </div>
                <div>
                  <label htmlFor="phone" className="text-xs tracking-[0.2em] text-muted-foreground uppercase">
                    Phone
                  </label>
                  <input id="phone" name="phone" type="tel" className={fieldClass} autoComplete="tel" />
                  {errors.phone ? <p className="mt-2 text-xs text-destructive">{errors.phone}</p> : null}
                </div>
                <div>
                  <label htmlFor="date" className="text-xs tracking-[0.2em] text-muted-foreground uppercase">
                    Date
                  </label>
                  <input id="date" name="date" type="date" className={fieldClass} />
                  {errors.date ? <p className="mt-2 text-xs text-destructive">{errors.date}</p> : null}
                </div>
                <div>
                  <label htmlFor="time" className="text-xs tracking-[0.2em] text-muted-foreground uppercase">
                    Time
                  </label>
                  <select id="time" name="time" defaultValue="" className={fieldClass}>
                    <option value="">Select a seating</option>
                    {times.map((t) => (
                      <option key={t} value={t}>
                        {t}
                      </option>
                    ))}
                  </select>
                  {errors.time ? <p className="mt-2 text-xs text-destructive">{errors.time}</p> : null}
                </div>
                <div>
                  <label htmlFor="guests" className="text-xs tracking-[0.2em] text-muted-foreground uppercase">
                    Guests
                  </label>
                  <select id="guests" name="guests" defaultValue="2" className={fieldClass}>
                    {[1, 2, 3, 4, 5, 6].map((n) => (
                      <option key={n} value={n}>
                        {n} {n === 1 ? "guest" : "guests"}
                      </option>
                    ))}
                  </select>
                </div>
                <div className="sm:col-span-2">
                  <label htmlFor="notes" className="text-xs tracking-[0.2em] text-muted-foreground uppercase">
                    Occasion or dietary notes
                  </label>
                  <textarea id="notes" name="notes" rows={4} className={fieldClass} />
                </div>
              </div>
              <button type="submit" className="btn-gold mt-8 w-full sm:w-auto">
                Request Table
              </button>
              {sent ? (
                <p role="status" className="mt-5 text-sm text-gold">
                  Thank you — your request is with our reservations team.
                </p>
              ) : null}
            </form>
          </Reveal>

          <Reveal delay={0.15} className="space-y-8">
            <div className="luxe-card p-8">
              <p className="eyebrow">Opening Hours</p>
              <ul className="mt-5 space-y-3 text-sm">
                {site.hours.map((h) => (
                  <li key={h.day} className="flex justify-between gap-4">
                    <span className="text-muted-foreground">{h.day}</span>
                    <span className="text-right">{h.time}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="luxe-card p-8">
              <p className="eyebrow">Large Parties</p>
              <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
                For seven guests or more, private dining or full buy-outs, call us directly.
              </p>
              <a href={`tel:${site.phone.replace(/\D/g, "")}`} className="btn-ghost-gold mt-6">
                {site.phone}
              </a>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
