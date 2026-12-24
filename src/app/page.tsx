"use client";

import { Fragment, useEffect, useState } from "react";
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
      // Counted in Visitors analytics as a custom event
      data-visitors-event="copy_email"
      aria-label={copied ? "Email address copied" : `Copy email address ${EMAIL}`}
      aria-live="polite"
      className="cursor-pointer transition-opacity duration-150 hover:opacity-50"
    >
      {copied ? "Copied" : "Mail"}
    </button>
  );
}

// How far you scroll before the button slides away
const HIDE_AFTER_PX = 40;

export default function Home() {
  const { scrollY } = useScroll();
  const [scrolled, setScrolled] = useState(false);
  useMotionValueEvent(scrollY, "change", (y) => setScrolled(y > HIDE_AFTER_PX));

  // Clicking the logo turns the page into a terminal; styles live in globals.css under data-mode="terminal"
  const [terminal, setTerminal] = useState(false);
  useEffect(() => {
    const root = document.documentElement;
    if (terminal) root.dataset.mode = "terminal";
    else delete root.dataset.mode;
    return () => {
      delete root.dataset.mode;
    };
  }, [terminal]);

  return (
    <MotionConfig reducedMotion="user">
      {/* A shorter top row lifts the text a little above the center of the screen */}
      <motion.div
        variants={pageVariants}
        initial="hidden"
        animate="visible"
        className="grid min-h-svh grid-rows-[2fr_auto_3fr] justify-items-center gap-y-8 bg-background px-4 font-semibold text-foreground"
      >
        <Header terminal={terminal} onToggleTerminal={() => setTerminal((t) => !t)} />

        <motion.main
          variants={itemVariants}
          className="terminal-copy flex max-w-[395px] flex-col gap-4 text-[13px] leading-[16px] tracking-[-0.04em]"
        >
          <p>Hey, I’m Hazar, a design founder.</p>
          {/* Titles sit indented from the text around them */}
          <div className="flex flex-col gap-2 pl-8">
            <p>
              Co-founder of{" "}
              <a
                href="https://thepromptjourney.com"
                target="_blank"
                rel="noopener noreferrer"
                className="transition-opacity duration-150 hover:opacity-50"
              >
                Prompt Journey
              </a>
            </p>
            <p>
              Founder of{" "}
              <a
                href="https://dazedbrowser.com"
                target="_blank"
                rel="noopener noreferrer"
                className="transition-opacity duration-150 hover:opacity-50"
              >
                Dazed
              </a>
            </p>
          </div>
          <p>
            My work covers product, brand and web design for tech companies, and the growth that follows launch. Half of
            it is for clients, half for companies of my own.
          </p>
          <p>Outside of all this, I travel the world and make music. Both find their way into the work.</p>
          <div>
            <p className="text-muted">Clients include</p>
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
            <span aria-hidden className="terminal-cursor" />
          </p>
        </motion.main>
      </motion.div>

      {/* Scrolls in below the first screen */}
      <IndexGrid light />

      {/* Faint scanlines and vignette over everything while in terminal mode */}
      {terminal && <div aria-hidden className="terminal-screen" />}

      {/* Lined up with the left edge of the text (395px column). Slides out of the bottom of the page on scroll, and back in at the top */}
      <motion.a
        initial={{ y: 100 }}
        animate={{ y: scrolled ? 100 : 0 }}
        transition={{ type: "spring", stiffness: 260, damping: 30 }}
        inert={scrolled}
        href="https://cal.com/hazarnlnl/intro-with-hazar"
        target="_blank"
        rel="noopener noreferrer"
        className="terminal-button fixed bottom-4 left-[max(1rem,calc(50%-197.5px))] sm:bottom-5 z-40 rounded-full bg-button px-4 py-2.5 text-[13px] leading-[18px] font-semibold whitespace-nowrap tracking-[-0.04em] text-button-text transition-colors duration-150 hover:bg-button-hover"
      >
        Start a project
      </motion.a>
    </MotionConfig>
  );
}
