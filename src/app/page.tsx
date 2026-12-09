"use client";

import { useState } from "react";
import { MotionConfig, motion, useMotionValueEvent, useScroll, type Variants } from "framer-motion";
import Header from "./Header";
import IndexGrid from "./work/IndexGrid";

const EASE_OUT = [0.22, 1, 0.36, 1] as const;

// The headline fades up on load
const pageVariants: Variants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.08, delayChildren: 0.1 } },
};

const itemVariants: Variants = {
  hidden: { opacity: 0, y: 6, filter: "blur(4px)" },
  visible: { opacity: 1, y: 0, filter: "blur(0px)", transition: { duration: 0.5, ease: EASE_OUT } },
};

// Project names sit lighter than the headline and turn black on hover
const NAME_CLASS = "text-[#8c8c8c] transition-colors duration-150 group-hover:text-black";

// A flat logo drawn in the text color, so it turns black with the name on hover
const LOGO_CLASS = "relative -top-[0.08em] mr-[0.28em] inline-block size-[0.75em] align-middle";

// Prompt Journey mark, painted with the current text color through a mask
function PromptJourneyLogo() {
  return (
    <span
      aria-hidden
      className={`${LOGO_CLASS} bg-current`}
      style={{
        maskImage: "url(/prompt-journey-mark.svg)",
        maskSize: "contain",
        maskRepeat: "no-repeat",
        maskPosition: "center",
      }}
    />
  );
}

// How far you scroll before the button slides away
const HIDE_AFTER_PX = 40;

export default function Home() {
  const { scrollY } = useScroll();
  const [scrolled, setScrolled] = useState(false);
  useMotionValueEvent(scrollY, "change", (y) => setScrolled(y > HIDE_AFTER_PX));

  return (
    <MotionConfig reducedMotion="user">
      {/* Equal outer rows keep the headline in the exact center of the screen */}
      <motion.div
        variants={pageVariants}
        initial="hidden"
        animate="visible"
        className="grid min-h-svh grid-rows-[1fr_auto_1fr] justify-items-center gap-y-8 bg-white px-4 font-semibold text-[#262626]"
      >
        <Header />

        <motion.h1
          variants={itemVariants}
          className="max-w-[640px] text-center text-[32px] leading-[1.1] tracking-[-0.04em]"
        >
          {/* One line each: who, what, then the project */}
          <span className="block">Design founder</span>
          <span className="block">currently building</span>
          <a href="https://thepromptjourney.com" target="_blank" rel="noopener noreferrer" className="group">
            {/* Keeps the logo and its full name on one line, and both change color on hover */}
            <span className={`whitespace-nowrap ${NAME_CLASS}`}>
              <PromptJourneyLogo />
              Prompt Journey
            </span>
          </a>
        </motion.h1>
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
