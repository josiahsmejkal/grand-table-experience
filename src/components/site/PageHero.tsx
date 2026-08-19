import { motion } from "motion/react";

interface PageHeroProps {
  eyebrow: string;
  title: string;
  description: string;
  image: string;
}

export function PageHero({ eyebrow, title, description, image }: PageHeroProps) {
  return (
    <header className="relative isolate flex min-h-[52vh] items-end overflow-hidden pt-28 pb-14 sm:min-h-[60vh]">
      <img
        src={image}
        alt=""
        aria-hidden="true"
        className="absolute inset-0 -z-10 h-full w-full object-cover opacity-45"
        loading="lazy"
      />
      <div
        className="absolute inset-0 -z-10 bg-gradient-to-t from-background via-background/80 to-background/40"
        aria-hidden="true"
      />
      <div className="mx-auto w-full max-w-6xl px-5 sm:px-8">
        <motion.p
          className="eyebrow"
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          {eyebrow}
        </motion.p>
        <motion.h1
          className="mt-4 max-w-3xl text-4xl font-semibold sm:text-5xl md:text-6xl"
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.1 }}
        >
          {title}
        </motion.h1>
        <motion.p
          className="mt-5 max-w-xl text-base leading-relaxed text-muted-foreground"
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          {description}
        </motion.p>
      </div>
    </header>
  );
}
