export interface Testimonial {
  id: string;
  name: string;
  role: string;
  rating: number;
  quote: string;
  initials: string;
}

export const testimonials: Testimonial[] = [
  {
    id: "t1",
    name: "Amelia Hartford",
    role: "Food Critic, The Gilded Fork",
    rating: 5,
    initials: "AH",
    quote:
      "Luxor is the rare restaurant where precision and warmth share the same plate. The wagyu tartare alone justifies the journey.",
  },
  {
    id: "t2",
    name: "Daniel Okafor",
    role: "Regular Guest since 2019",
    rating: 5,
    initials: "DO",
    quote:
      "Six anniversaries celebrated here. The team remembers every detail — the table, the vintage, even the flowers.",
  },
  {
    id: "t3",
    name: "Sofia Mendes",
    role: "Head of Events, Aurelia Group",
    rating: 5,
    initials: "SM",
    quote:
      "We hosted 60 executives in the private dining room. Flawless service, and the kitchen adapted to every dietary request.",
  },
  {
    id: "t4",
    name: "Julian Reyes",
    role: "Sommelier & Guest",
    rating: 5,
    initials: "JR",
    quote:
      "The cellar is genuinely world-class. Pairings were thoughtful rather than showy — a sign of real confidence.",
  },
  {
    id: "t5",
    name: "Priya Raghunathan",
    role: "Wedding Client",
    rating: 5,
    initials: "PR",
    quote:
      "They catered our wedding for 140 guests and every course arrived hot, beautiful, and exactly on cue.",
  },
];
