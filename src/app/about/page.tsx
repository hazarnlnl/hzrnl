import type { Metadata } from "next";
import * as motion from "framer-motion/client";
import Header from "../Header";

export const metadata: Metadata = { title: "About – Hazar nl" };

// One paragraph per entry
const ABOUT = [
  "Hey, I’m Hazar, a design founder.",
  "I design brands, products and websites with startup founders who don’t wait around. I work close to the people building the thing, and I care about the details you feel before you notice.",
  "I make my own products too: Prompt Journey now, Cargo soon.",
  "Away from design, I’m travelling the world and making music. Both find their way back into the work.",
  "Projects start at $6K",
];

export default function About() {
  return (
    // Equal outer rows keep the text in the exact center of the screen
    <div className="grid min-h-svh grid-rows-[1fr_auto_1fr] justify-items-center gap-y-8 bg-white px-4">
      <Header />
      <motion.main
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.4 }}
        className="flex max-w-[395px] flex-col gap-4 text-[13px] leading-[16px] font-semibold tracking-[-0.04em] text-[#262626]"
      >
        {ABOUT.map((paragraph) => (
          <p key={paragraph}>{paragraph}</p>
        ))}
      </motion.main>
    </div>
  );
}
