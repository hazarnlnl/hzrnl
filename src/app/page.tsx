"use client";

import { useState } from "react";
import { MotionConfig, motion, useMotionValueEvent, useScroll, type Variants } from "framer-motion";
import Header from "./Header";
import IndexGrid from "./work/IndexGrid";

const EASE_OUT = [0.22, 1, 0.36, 1] as const;

// The text fades up on load
const pageVariants: Variants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.08, delayChildren: 0.1 } },
};

const itemVariants: Variants = {
  hidden: { opacity: 0, y: 6, filter: "blur(4px)" },
  visible: { opacity: 1, y: 0, filter: "blur(0px)", transition: { duration: 0.5, ease: EASE_OUT } },
};

// One paragraph per entry
const ABOUT = [
  "Hey, I’m Hazar, a design founder.",
  "I design brands, products and websites with startup founders who don’t wait around. I work close to the people building the thing, and I care about the details you feel before you notice.",
  "I make my own products too: Prompt Journey now, Cargo soon.",
  "Away from design, I’m travelling the world and making music. Both find their way back into the work.",
  "Projects start at $6K",
];

// How far you scroll before the button slides away
const HIDE_AFTER_PX = 40;

export default function Home() {
  const { scrollY } = useScroll();
  const [scrolled, setScrolled] = useState(false);
  useMotionValueEvent(scrollY, "change", (y) => setScrolled(y > HIDE_AFTER_PX));

  return (
    <MotionConfig reducedMotion="user">
      {/* Equal outer rows keep the text in the exact center of the screen */}
      <motion.div
        variants={pageVariants}
        initial="hidden"
        animate="visible"
        className="grid min-h-svh grid-rows-[1fr_auto_1fr] justify-items-center gap-y-8 bg-white px-4 font-semibold text-[#262626]"
      >
        <Header />

        <motion.main
          variants={itemVariants}
          className="flex max-w-[395px] flex-col gap-4 text-[13px] leading-[16px] tracking-[-0.04em]"
        >
          {ABOUT.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </motion.main>
      </motion.div>

      {/* Scrolls in below the first screen */}
      <IndexGrid light />

      {/* Slides out of the bottom of the page on scroll, and back in at the top */}
      <motion.a
        initial={{ y: 100 }}
        animate={{ y: scrolled ? 100 : 0 }}
        transition={{ type: "spring", stiffness: 260, damping: 30 }}
        inert={scrolled}
        href="https://cal.com/hazarnlnl/intro-with-hazar"
        target="_blank"
        rel="noopener noreferrer"
        className="fixed bottom-8 left-1/2 z-40 -translate-x-1/2 rounded-full bg-[#262626] px-6 py-3.5 text-[16px] leading-[20px] font-semibold whitespace-nowrap tracking-[-0.04em] text-[#f1f1f1] transition-colors duration-150 hover:bg-[#3a3a3a]"
      >
        Start a project
      </motion.a>
    </MotionConfig>
  );
}
