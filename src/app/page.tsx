"use client";

import { useState } from "react";
import { MotionConfig, motion, useMotionValueEvent, useScroll, type Variants } from "framer-motion";
import Image from "next/image";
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

const NAME_CLASS = "transition-opacity duration-150 group-hover:opacity-50";

// The silver Prompt Journey app icon, sized to the text around it. Tilts when its link is hovered.
function PromptJourneyIcon() {
  return (
    <span
      aria-hidden
      className="relative -top-[0.06em] -my-[0.2em] mr-[0.24em] inline-flex size-[1.2em] items-center justify-center rounded-[25%] align-middle transition-transform duration-300 ease-[cubic-bezier(0.34,1.56,0.64,1)] group-hover:-rotate-10 motion-reduce:transition-none shadow-[inset_0_0_0.5px_0.5px_rgb(214_214_214/0.5)]"
      style={{
        backgroundImage:
          "linear-gradient(136.67deg, #f3f3f3 2.6%, #e7e8ee 27.1%, #c2c5d5 46.2%, #babcca 59.6%, #e7e8ee 85.5%, #f3f3f3 97%)",
      }}
    >
      <Image src="/prompt-journey-mark.svg" alt="" width={77} height={78} loading="eager" unoptimized className="h-auto w-[53.5%]" />
    </span>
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
          className="max-w-[640px] text-center text-[24px] leading-[1.4] tracking-[-0.04em] text-balance sm:text-[32px] sm:leading-[44px]"
        >
          Design founder currently building{" "}
          <a href="https://thepromptjourney.com" target="_blank" rel="noopener noreferrer" className="group">
            {/* Keeps the icon on the same line as the name. Only the name fades on hover. */}
            <span className="whitespace-nowrap">
              <PromptJourneyIcon />
              <span className={NAME_CLASS}>Prompt</span>
            </span>{" "}
            <span className={NAME_CLASS}>Journey</span>
          </a>{" "}
          and Cargo <span className="text-[#bbb]">(soon)</span>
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
