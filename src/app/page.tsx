"use client";

import { Fragment, useState } from "react";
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

// Add an href to link a client's site
const CLIENTS: { name: string; href?: string }[] = [
  { name: "Flowla", href: "https://flowla.com/" },
  { name: "Talentgrid" },
  { name: "Jotform", href: "https://www.jotform.com/" },
  { name: "Dpark", href: "https://itsdpark.com/" },
  { name: "Polify", href: "https://www.polify.xyz/" },
  { name: "Graphisoft", href: "https://www.graphisoft.com/" },
  { name: "Trove", href: "https://trove.is/" },
];

// Ways to reach me, shown in a row under the clients
const CONTACT_LINKS = [
  { label: "Contact", href: "https://t.me/hzrnl" },
  { label: "X", href: "https://x.com/hazarnlnl" },
  { label: "Mail", href: "mailto:hazarnl.garden@gmail.com" },
];

// Links in the text: lighter grey, black on hover
const LINK_CLASS = "text-[#8c8c8c] transition-colors duration-150 hover:text-black";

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
          <p>Hey, I’m Hazar, a design founder.</p>
          <p>
            Currently building{" "}
            <a
              href="https://thepromptjourney.com"
              target="_blank"
              rel="noopener noreferrer"
              className={LINK_CLASS}
            >
              Prompt Journey
            </a>
            .
          </p>
          <p>
            What I do best is take a product from the first design draft all the way to building it, so nothing gets
            lost between the idea and what ships.
          </p>
          <div>
            <p className="text-[#8c8c8c]">Clients include</p>
            <ul className="mt-4">
              {CLIENTS.map(({ name, href }) => (
                <li key={name}>
                  {href ? (
                    <a
                      href={href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="transition-opacity duration-150 hover:opacity-50"
                    >
                      {name}
                    </a>
                  ) : (
                    name
                  )}
                </li>
              ))}
            </ul>
          </div>
          {/* One sentence: Contact, X, Mail */}
          <p>
            {CONTACT_LINKS.map(({ label, href }, i) => (
              <Fragment key={label}>
                {i > 0 && ", "}
                <a
                  href={href}
                  target={href.startsWith("mailto:") ? undefined : "_blank"}
                  rel="noopener noreferrer"
                  className="transition-opacity duration-150 hover:opacity-50"
                >
                  {label}
                </a>
              </Fragment>
            ))}
          </p>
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
        className="fixed bottom-4 left-1/2 sm:bottom-5 z-40 -translate-x-1/2 rounded-full bg-[#262626] px-4 py-2.5 text-[13px] leading-[18px] font-semibold whitespace-nowrap tracking-[-0.04em] text-[#f1f1f1] transition-colors duration-150 hover:bg-[#3a3a3a]"
      >
        Start a project
      </motion.a>
    </MotionConfig>
  );
}
