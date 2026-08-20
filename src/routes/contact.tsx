import { createFileRoute } from "@tanstack/react-router";
import { useState, type FormEvent } from "react";
import { Mail, MapPin, Phone } from "lucide-react";
import { toast } from "sonner";

import kitchen from "@/assets/kitchen.jpg";
import { PageHero } from "@/components/site/PageHero";
import { Reveal } from "@/components/site/Reveal";
import { site } from "@/data/site";

export const Route = createFileRoute("/contact")({
  component: Contact,
  head: () => ({
    meta: [
      { title: "Contact Luxor | Address, Phone & Enquiries" },
      {
        name: "description",
        content:
          "Reach the Luxor team in San Francisco — address, phone, email, opening hours and enquiries for press, events and private dining.",
      },
      { property: "og:title", content: "Contact Luxor | Address, Phone & Enquiries" },
      {
        property: "og:description",
        content: "Address, phone, email and opening hours for Luxor in San Francisco.",
      },
      { property: "og:url", content: "/contact" },
      { property: "og:type", content: "website" },
    ],
    links: [{ rel: "canonical", href: "/contact" }],
  }),
});

const fieldClass =
  "mt-2 w-full rounded-sm border border-border bg-surface px-4 py-3 text-sm text-foreground outline-none transition-colors focus:border-gold";

interface Errors {
  name?: string;
  email?: string;
  message?: string;
}

function Contact() {
  const [errors, setErrors] = useState<Errors>({});

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const get = (k: string) => String(data.get(k) ?? "").trim();
    const next: Errors = {};

    if (get("name").length < 2) next.name = "Please enter your name.";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(get("email"))) next.email = "Enter a valid email address.";
    if (get("message").length < 10) next.message = "Tell us a little more (10 characters minimum).";

    setErrors(next);
    if (Object.keys(next).length > 0) {
      toast.error("Please correct the highlighted fields.");
      return;
    }

    toast.success("Message sent — we reply within one business day.");
    e.currentTarget.reset();
  }

  return (
    <>
      <PageHero
        eyebrow="Contact"
        title="Come find us on Nob Hill"
        description="Questions, press, private dining or a note to the kitchen — we read everything."
        image={kitchen}
      />

      <section className="mx-auto max-w-6xl px-5 py-24 sm:px-8">
        <div className="grid gap-14 lg:grid-cols-2">
          <Reveal className="space-y-8">
            <ul className="space-y-6">
              {[
                { icon: MapPin, label: "Address", value: site.address, href: undefined },
                { icon: Phone, label: "Phone", value: site.phone, href: `tel:${site.phone.replace(/\D/g, "")}` },
                { icon: Mail, label: "Email", value: site.email, href: `mailto:${site.email}` },
              ].map(({ icon: Icon, label, value, href }) => (
                <li key={label} className="flex gap-4">
                  <span className="grid h-11 w-11 shrink-0 place-items-center rounded-sm border border-gold/40 text-gold">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <div className="min-w-0">
                    <p className="text-xs tracking-[0.2em] text-muted-foreground uppercase">{label}</p>
                    {href ? (
                      <a href={href} className="mt-1 block text-base transition-colors hover:text-gold">
                        {value}
                      </a>
                    ) : (
                      <p className="mt-1 text-base">{value}</p>
                    )}
                  </div>
                </li>
              ))}
            </ul>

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

            <iframe
              src={site.mapEmbed}
              title="Map showing the location of Luxor in San Francisco"
              loading="lazy"
              className="h-72 w-full rounded-sm border border-border grayscale"
            />
          </Reveal>

          <Reveal delay={0.15}>
            <form onSubmit={handleSubmit} noValidate className="luxe-card p-8 sm:p-10">
              <h2 className="text-2xl font-semibold">Send a message</h2>
              <div className="mt-8 space-y-6">
                <div>
                  <label htmlFor="c-name" className="text-xs tracking-[0.2em] text-muted-foreground uppercase">
                    Name
                  </label>
                  <input id="c-name" name="name" className={fieldClass} autoComplete="name" />
                  {errors.name ? <p className="mt-2 text-xs text-destructive">{errors.name}</p> : null}
                </div>
                <div>
                  <label htmlFor="c-email" className="text-xs tracking-[0.2em] text-muted-foreground uppercase">
                    Email
                  </label>
                  <input id="c-email" name="email" type="email" className={fieldClass} autoComplete="email" />
                  {errors.email ? <p className="mt-2 text-xs text-destructive">{errors.email}</p> : null}
                </div>
                <div>
                  <label htmlFor="c-subject" className="text-xs tracking-[0.2em] text-muted-foreground uppercase">
                    Subject
                  </label>
                  <select id="c-subject" name="subject" defaultValue="General" className={fieldClass}>
                    {["General", "Private dining", "Press", "Careers"].map((s) => (
                      <option key={s} value={s}>
                        {s}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label htmlFor="c-message" className="text-xs tracking-[0.2em] text-muted-foreground uppercase">
                    Message
                  </label>
                  <textarea id="c-message" name="message" rows={6} className={fieldClass} />
                  {errors.message ? <p className="mt-2 text-xs text-destructive">{errors.message}</p> : null}
                </div>
              </div>
              <button type="submit" className="btn-gold mt-8 w-full sm:w-auto">
                Send Message
              </button>
            </form>
          </Reveal>
        </div>
      </section>
    </>
  );
}
