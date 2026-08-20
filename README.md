# Grand Table Experience

I'm building a luxury fine dining restaurant website and need production-ready code. Create a **fully functional, high-converting Next.js restaurant website** that delivers a premium, Michelin-star caliber experience.

## Brand & Design System

**Color Palette:**

- Deep Black (#0B0B0B) — primary background

- Gold (#D4AF37) — accents and highlights

- White (#FFFFFF) — text and contrast

- Dark Gray (#1A1A1A) — secondary backgrounds

**Typography:**

- Headings: Playfair Display

- Body: Inter

**Visual Effects:**

- Smooth scroll behavior

- Fade-in animations on scroll

- Luxury hover effects with subtle transitions

- Parallax hero section

- Glassmorphism navigation bar

## Tech Stack

- **Framework:** Next.js with App Router

- **Language:** TypeScript

- **Styling:** Tailwind CSS

- **Animations:** Framer Motion

- **Icons:** Lucide Icons

- **Performance:** Image optimization, lazy loading, responsive images

## Core Requirements

**Performance & UX:**

- Mobile-first responsive design

- SEO optimized (meta tags, structured data, Open Graph)

- Accessibility compliant (WCAG 2.1 AA standard)

- Fast loading times with optimized images

- Sticky navigation bar across all pages

**Pages to Build (9 total):**

1. **Home** — Hero with full-screen background video of food preparation, headline "An Unforgettable Fine Dining Experience," subtitle "Crafted with passion, served with perfection," dual CTA buttons (Reserve a Table, Explore Menu), animated floating food images

2. **About** — Restaurant story, premium interior photography, awards & achievements, years of experience, dining philosophy

3. **Our Menu** — Card-based layout organized by category (Starters, Soups, Main Course, Seafood, Steaks, Pasta, Desserts, Drinks, Wine Collection). Each item displays: high-quality image, description, price, "Popular" badge (where applicable), dietary icons (vegetarian/spicy)

4. **Chef's Specials** — Chef profile with portrait, experience summary, awards, signature dishes showcase

5. **Gallery** — Masonry layout with lightbox preview; include kitchen, interior, food photography, and customer moments

6. **Reservations** — Functional form capturing: name, email, phone, guest count, date, time, special requests. Provide instant confirmation UI post-submission

7. **Events & Catering** — Showcase: birthday parties, corporate events, private dining, wedding catering. Include custom event booking capability

8. **Testimonials** — Customer reviews with star ratings, profile photos, smooth carousel navigation

9. **Contact** — Interactive Google Map embed, address, phone, email, opening hours, social media icons, WhatsApp integration button

## Component Architecture

**Must Include:**

- Reusable component structure (Header, Hero, MenuCard, TestimonialCard, Footer, etc.)

- Image optimization with `next/image` for all visuals

- Form validation and error handling

- Skeleton loaders for dynamic content

- Smooth page transitions

**Navigation:**

- Sticky header with smooth scroll-to-section links

- Mobile hamburger menu with smooth animation

- Footer with quick links, newsletter signup, social icons

## Data & Integration

- **Reservation Form:** Validate inputs, display success confirmation

- **Contact Form:** Email validation, success state

- **Google Maps:** Embed restaurant location

- **WhatsApp Button:** Link to WhatsApp chat (use placeholder number; can be customized)

- **Menu Data:** Structure as JSON/objects for easy updates (items, prices, categories, dietary tags)

## Deliverables

Return a **complete, production-ready Next.js project** with:

- All 9 pages fully functional and styled

- Complete component library

- Mobile and desktop responsive layouts

- All animations and effects implemented

- Forms with validation

- Optimized images and lazy loading

- Clean, well-organized file structure

- Ready to deploy

The website must feel luxurious, trustworthy, and conversion-focused—every interaction should reinforce premium fine dining quality and encourage reservations.

This project was built with [Lovable](https://lovable.dev).

## Build with Lovable

Continue developing this project in the [Lovable editor](https://lovable.dev/projects/57f5e587-3c0b-4301-af3f-b86b3d382b62).

- **Ship faster**: describe what you want to build and Lovable handles the code.
- **Stay in sync**: every change made in Lovable is committed straight to this repository.
- **Full ownership**: this code is yours. Push to `main` on GitHub and your changes sync back into Lovable, ready for your next prompt.

## Development

Prefer working locally? You need Node.js and npm — [install with nvm](https://github.com/nvm-sh/nvm#installing-and-updating).

```sh
git clone <this-repository-url>
cd <repository-name>
npm i
npm run dev
```
