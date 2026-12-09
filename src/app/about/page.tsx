import type { Metadata } from "next";
import * as motion from "framer-motion/client";
import Link from "next/link";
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
        {/* Back to the homepage, lined up with the text above */}
        <Link
          href="/"
          aria-label="Back to home"
          className="mt-2 -ml-1 self-start p-1 text-[#8c8c8c] transition-colors duration-150 hover:text-black"
        >
          <svg viewBox="0 0 16 16" aria-hidden className="block size-4" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
            <path d="M13 8H3M7.5 3.5 3 8l4.5 4.5" />
          </svg>
        </Link>
      </motion.main>
    </div>
  );
}
