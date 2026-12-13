import { useEffect, useState } from "react";
import {
  AnimatePresence,
  motion,
  useReducedMotion,
} from "framer-motion";

const artwork = [
  {
    alt: "A small ship sails across dark waves beneath a golden moon",
    focus: "72% 85%",
  },
  {
    alt: "A monochrome portrait of a cloaked swordsman beneath a fractured sky",
    focus: "35% 36%",
  },
  {
    alt: "A straw-hatted pirate surrounded by swirling copper clouds",
    focus: "70% 36%",
  },
  {
    alt: "A leaping silhouette framed by clouds and a full moon",
    focus: "65% 43%",
  },
  {
    alt: "A straw-hatted figure faces a moonlit sky",
    focus: "62% 44%",
  },
  {
    alt: "A straw-hat skull and crossbones above dark ocean waves",
    focus: "50% 47%",
  },
  {
    alt: "Crossed swords against a deep green background",
    focus: "62% 50%",
  },
  {
    alt: "A laughing pirate surrounded by curling white clouds",
    focus: "65% 50%",
  },
  {
    alt: "A smiling face beneath a straw hat against a rising sun",
    focus: "72% 50%",
  },
  {
    alt: "A close-up of a pirate's eyes beneath a red-banded straw hat",
    focus: "55% 50%",
  },
].map((slide, index) => ({
  ...slide,
  src: new URL(
    `../assets/banner/${index + 1}.jpg`,
    import.meta.url
  ).href,
}));

const intervalMs = 6000;

export default function ProfileHeader() {
  const reducedMotion = useReducedMotion();
  const [index, setIndex] = useState(0);

  const slide = artwork[index];

  useEffect(() => {
    const next = new Image();
    next.src = artwork[(index + 1) % artwork.length].src;

    if (reducedMotion) return;

    const timer = window.setTimeout(() => {
      setIndex((current) => (current + 1) % artwork.length);
    }, intervalMs);

    return () => window.clearTimeout(timer);
  }, [index, reducedMotion]);

  return (
    <section
      className="bg-white"
      aria-label="Header artwork"
      aria-roledescription="carousel"
    >
      {/* Stamp Paper */}
      <div
        className="
          text-[#292923]
          [mask:radial-gradient(circle_at_top,transparent_5px,#000_5.5px)_top/16px_100%_round_no-repeat,radial-gradient(circle_at_bottom,transparent_5px,#000_5.5px)_bottom/16px_100%_round_no-repeat,radial-gradient(circle_at_left,transparent_5px,#000_5.5px)_left/100%_16px_no-repeat_round,radial-gradient(circle_at_right,transparent_5px,#000_5.5px)_right/100%_16px_no-repeat_round]
          [mask-composite:intersect]
        "
      >
        {/* Artwork Container */}
        <div
          className="
            relative
            h-[clamp(146px,31vw,232px)]
            overflow-hidden
            bg-[#151613]
          "
        >
          <AnimatePresence initial={false}>
            <motion.img
              key={slide.src}
              src={slide.src}
              alt={slide.alt}
              className="absolute inset-0 h-full w-full object-cover"
              style={{
                objectPosition: slide.focus,
              }}
              initial={{
                opacity: 0,
                scale: reducedMotion ? 1 : 1.055,
              }}
              animate={{
                opacity: 1,
                scale: 1,
              }}
              exit={{
                opacity: 0,
                scale: reducedMotion ? 1 : 1.015,
              }}
              transition={{
                duration: reducedMotion ? 0 : 1.1,
                ease: [0.22, 1, 0.36, 1],
              }}
            />
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}