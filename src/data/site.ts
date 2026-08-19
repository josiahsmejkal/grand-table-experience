export const site = {
  name: "Luxor",
  tagline: "Fine Dining",
  phone: "+1 (415) 555-0188",
  whatsapp: "14155550188",
  email: "reservations@luxor-dining.com",
  address: "128 Marlowe Street, Nob Hill, San Francisco, CA 94108",
  mapEmbed:
    "https://www.google.com/maps?q=Nob+Hill,+San+Francisco,+CA&output=embed",
  hours: [
    { day: "Monday – Thursday", time: "5:30 PM – 11:00 PM" },
    { day: "Friday – Saturday", time: "5:00 PM – 12:30 AM" },
    { day: "Sunday", time: "5:00 PM – 10:00 PM" },
    { day: "Lunch (Fri – Sun)", time: "12:00 PM – 3:00 PM" },
  ],
  socials: [
    { label: "Instagram", href: "https://instagram.com" },
    { label: "Facebook", href: "https://facebook.com" },
    { label: "X", href: "https://x.com" },
  ],
};

export const navLinks = [
  { to: "/", label: "Home" },
  { to: "/about", label: "About" },
  { to: "/menu", label: "Menu" },
  { to: "/specials", label: "Chef's Specials" },
  { to: "/gallery", label: "Gallery" },
  { to: "/events", label: "Events" },
  { to: "/testimonials", label: "Testimonials" },
  { to: "/contact", label: "Contact" },
] as const;
