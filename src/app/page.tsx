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

// Ways to reach me, shown as one sentence under the clients
const CONTACT_LINKS = [
  { label: "Contact", href: "https://t.me/hzrnl" },
  { label: "X", href: "https://x.com/hazarnlnl" },
];
const EMAIL = "hazarnl.garden@gmail.com";

// "Mail" copies the address and says so for a moment, so it works without a mail app
function CopyEmail() {
  const [copied, setCopied] = useState(false);
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(EMAIL);
    } catch {
      // Older browsers: copy through a hidden field
      const field = document.createElement("textarea");
      field.value = EMAIL;
      document.body.append(field);
      field.select();
      document.execCommand("copy");
      field.remove();
    }
    setCopied(true);
    setTimeout(() => setCopied(false), 1500);
  };
  return (
    <button
      type="button"
      onClick={copy}
      aria-label={copied ? "Email address copied" : `Copy email address ${EMAIL}`}
      aria-live="polite"
      className="cursor-pointer transition-opacity duration-150 hover:opacity-50"
    >
      {copied ? "Copied" : "Mail"}
    </button>
  );
}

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
            I’m at my best at the very start: turning a rough idea into a first version people can actually use,
            fast. Then I stay on to design and build it into the real product.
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
            {CONTACT_LINKS.map(({ label, href }) => (
              <Fragment key={label}>
                <a
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="transition-opacity duration-150 hover:opacity-50"
                >
                  {label}
                </a>
                {", "}
              </Fragment>
            ))}
            <CopyEmail />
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
