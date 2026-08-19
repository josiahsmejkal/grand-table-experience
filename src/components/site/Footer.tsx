import { Link } from "@tanstack/react-router";
import { Instagram, Facebook, Twitter, Mail, Phone, MapPin } from "lucide-react";
import { useState, type FormEvent } from "react";
import { navLinks, site } from "@/data/site";

const socialIcons = { Instagram, Facebook, X: Twitter } as const;

export function Footer() {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<"idle" | "error" | "done">("idle");

  const subscribe = (e: FormEvent) => {
    e.preventDefault();
    const valid = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email.trim());
    setStatus(valid ? "done" : "error");
    if (valid) setEmail("");
  };

  return (
    <footer className="mt-24 border-t border-border bg-surface/60">
      <div className="mx-auto grid max-w-6xl gap-12 px-5 py-16 sm:px-8 lg:grid-cols-4">
        <div>
          <span className="font-display text-2xl tracking-[0.28em] text-gradient-gold uppercase">
            {site.name}
          </span>
          <p className="mt-5 text-sm leading-relaxed text-muted-foreground">
            A modern temple of fine dining — seasonal tasting menus, a 1,200-label cellar,
            and service refined over two decades.
          </p>
          <ul className="mt-6 flex gap-3">
            {site.socials.map((s) => {
              const Icon = socialIcons[s.label as keyof typeof socialIcons];
              return (
                <li key={s.label}>
                  <a
                    href={s.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={s.label}
                    className="grid h-10 w-10 place-items-center rounded-sm border border-border text-gold transition-colors duration-300 hover:bg-gold hover:text-primary-foreground"
                  >
                    <Icon className="h-4 w-4" aria-hidden="true" />
                  </a>
                </li>
              );
            })}
          </ul>
        </div>

        <nav aria-label="Footer">
          <h3 className="eyebrow">Explore</h3>
          <ul className="mt-5 space-y-3 text-sm">
            {navLinks.map((l) => (
              <li key={l.to}>
                <Link
                  to={l.to}
                  className="text-muted-foreground transition-colors hover:text-gold"
                >
                  {l.label}
                </Link>
              </li>
            ))}
            <li>
              <Link
                to="/reservations"
                className="text-muted-foreground transition-colors hover:text-gold"
              >
                Reservations
              </Link>
            </li>
          </ul>
        </nav>

        <div>
          <h3 className="eyebrow">Visit</h3>
          <ul className="mt-5 space-y-4 text-sm text-muted-foreground">
            <li className="flex gap-3">
              <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-gold" aria-hidden="true" />
              {site.address}
            </li>
            <li className="flex gap-3">
              <Phone className="h-4 w-4 shrink-0 text-gold" aria-hidden="true" />
              <a href={`tel:${site.phone.replace(/\s/g, "")}`} className="hover:text-gold">
                {site.phone}
              </a>
            </li>
            <li className="flex gap-3">
              <Mail className="h-4 w-4 shrink-0 text-gold" aria-hidden="true" />
              <a href={`mailto:${site.email}`} className="break-all hover:text-gold">
                {site.email}
              </a>
            </li>
          </ul>
        </div>

        <div>
          <h3 className="eyebrow">Newsletter</h3>
          <p className="mt-5 text-sm text-muted-foreground">
            Seasonal menus, cellar releases and private events.
          </p>
          <form onSubmit={subscribe} noValidate className="mt-5 space-y-3">
            <label htmlFor="newsletter-email" className="sr-only">
              Email address
            </label>
            <input
              id="newsletter-email"
              type="email"
              value={email}
              onChange={(e) => {
                setEmail(e.target.value);
                setStatus("idle");
              }}
              placeholder="your@email.com"
              aria-invalid={status === "error"}
              className="w-full rounded-sm border border-input bg-background px-4 py-3 text-sm outline-none transition-colors focus:border-gold"
            />
            <button type="submit" className="btn-gold w-full">
              Subscribe
            </button>
            <p aria-live="polite" className="text-xs">
              {status === "error" ? (
                <span className="text-destructive">Please enter a valid email address.</span>
              ) : status === "done" ? (
                <span className="text-gold">Thank you — you're on the list.</span>
              ) : null}
            </p>
          </form>
        </div>
      </div>

      <div className="border-t border-border/60 py-6 text-center text-xs text-muted-foreground">
        © {new Date().getFullYear()} {site.name} {site.tagline}. All rights reserved.
      </div>
    </footer>
  );
}
