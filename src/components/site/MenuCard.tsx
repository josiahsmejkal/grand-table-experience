import { Flame, Leaf, WheatOff } from "lucide-react";
import type { MenuItem } from "@/data/menu";

const tagMeta = {
  vegetarian: { icon: Leaf, label: "Vegetarian" },
  spicy: { icon: Flame, label: "Spicy" },
  "gluten-free": { icon: WheatOff, label: "Gluten free" },
} as const;

export function MenuCard({ item }: { item: MenuItem }) {
  return (
    <article className="luxe-card group flex h-full flex-col overflow-hidden">
      <div className="relative aspect-[4/3] overflow-hidden">
        <img
          src={item.image}
          alt={item.name}
          width={900}
          height={700}
          loading="lazy"
          decoding="async"
          className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
        />
        {item.popular ? (
          <span className="absolute top-3 left-3 rounded-sm bg-gold px-3 py-1 text-[0.65rem] font-semibold tracking-[0.2em] text-primary-foreground uppercase">
            Popular
          </span>
        ) : null}
      </div>

      <div className="flex flex-1 flex-col gap-3 p-6">
        <div className="grid grid-cols-[minmax(0,1fr)_auto] items-baseline gap-3">
          <h3 className="min-w-0 text-xl font-semibold">{item.name}</h3>
          <span className="shrink-0 font-display text-lg text-gold">${item.price}</span>
        </div>
        <p className="text-sm leading-relaxed text-muted-foreground">{item.description}</p>

        {item.tags?.length ? (
          <ul className="mt-auto flex flex-wrap gap-2 pt-2">
            {item.tags.map((tag) => {
              const { icon: Icon, label } = tagMeta[tag];
              return (
                <li
                  key={tag}
                  className="inline-flex items-center gap-1.5 rounded-sm border border-border px-2.5 py-1 text-[0.68rem] tracking-wide text-gold-soft"
                >
                  <Icon className="h-3.5 w-3.5" aria-hidden="true" />
                  {label}
                </li>
              );
            })}
          </ul>
        ) : null}
      </div>
    </article>
  );
}

export function MenuCardSkeleton() {
  return (
    <div className="luxe-card overflow-hidden" aria-hidden="true">
      <div className="aspect-[4/3] animate-pulse bg-muted" />
      <div className="space-y-3 p-6">
        <div className="h-5 w-2/3 animate-pulse rounded bg-muted" />
        <div className="h-4 w-full animate-pulse rounded bg-muted" />
        <div className="h-4 w-4/5 animate-pulse rounded bg-muted" />
      </div>
    </div>
  );
}
