"use client";

import Image, { getImageProps } from "next/image";
import images from "@/data/work.json";
import { useCallback, useEffect, useRef, useState } from "react";
import { AnimatePresence, MotionConfig, motion } from "framer-motion";

type IndexItem = {
  src: string;
  width: number;
  height: number;
  alt: string;
};

// `light` is the homepage version: follows the site theme instead of always dark
type IndexGridProps = { light?: boolean };

const items: IndexItem[] = images.map((item) => ({ ...item, src: `/work/${item.src}` }));

const EASE_OUT = [0.22, 1, 0.36, 1] as const;
const VIDEO_REGEX = /\.(mp4|webm|mov)$/i;

// Fill columns left to right, always dropping the next item into the shortest
// column, so every column keeps the same width and heights follow each image.
function toColumns(items: IndexItem[], count: number) {
  const columns: { item: IndexItem; index: number }[][] = Array.from({ length: count }, () => []);
  const heights = new Array(count).fill(0);
  items.forEach((item, index) => {
    const shortest = heights.indexOf(Math.min(...heights));
    columns[shortest].push({ item, index });
    heights[shortest] += item.height / item.width;
  });
  return columns;
}

// Next's optimizer would flatten GIFs to their first frame
const isGif = (src: string) => src.toLowerCase().endsWith(".gif");

type MediaProps = { item: IndexItem; sizes: string; priority?: boolean; decoding?: "sync" | "async" };

function Media({ item, sizes, priority, decoding = "async" }: MediaProps) {
  if (VIDEO_REGEX.test(item.src)) {
    return (
      <video
        src={item.src}
        aria-label={item.alt}
        autoPlay
        muted
        loop
        playsInline
        className="block h-full w-full object-cover"
      />
    );
  }
  return (
    <Image
      src={item.src}
      alt={item.alt}
      width={item.width}
      height={item.height}
      sizes={sizes}
      priority={priority}
      decoding={decoding}
      unoptimized={isGif(item.src)}
      className="block h-full w-full object-cover"
    />
  );
}

// `thumb` is the grid's copy, shown under the big one in case that is still loading
type Open = { index: number; thumb?: string };

const COLUMNS = 2;

const ZOOM_SIZES = "92vw";

// Once the page has loaded, fetch every zoomed-in size so the first click is instant
function usePreloadZoomed() {
  // Holding on to the images keeps them in the browser's memory
  const loaded = useRef<HTMLImageElement[]>([]);

  useEffect(() => {
    const preload = () => {
      loaded.current = items
        .filter((item) => !VIDEO_REGEX.test(item.src))
        .map((item) => {
          const { props } = getImageProps({ ...item, sizes: ZOOM_SIZES, unoptimized: isGif(item.src) });
          const img = new window.Image();
          img.fetchPriority = "low";
          img.sizes = props.sizes ?? "";
          img.srcset = props.srcSet ?? "";
          img.src = props.src;
          img.decode().catch(() => {});
          return img;
        });
    };
    if (document.readyState === "complete") preload();
    else window.addEventListener("load", preload, { once: true });
    return () => window.removeEventListener("load", preload);
  }, []);
}

// Gap between one picture appearing and the next
const REVEAL_MS = 160;

const ZOOM = { type: "spring", stiffness: 260, damping: 32 } as const;

// Pictures that scroll into view together wait in line and appear one by one, in list order
function useRevealQueue() {
  const [shown, setShown] = useState<ReadonlySet<string>>(new Set());
  const queue = useRef<{ id: string; index: number }[]>([]);
  const timer = useRef<ReturnType<typeof setInterval> | undefined>(undefined);

  useEffect(
    () => () => {
      clearInterval(timer.current);
      timer.current = undefined;
    },
    [],
  );

  const reveal = useCallback((id: string, index: number) => {
    queue.current.push({ id, index });
    queue.current.sort((a, b) => a.index - b.index);
    timer.current ??= setInterval(() => {
      const next = queue.current.shift();
      if (next) {
        setShown((prev) => new Set(prev).add(next.id));
      } else {
        clearInterval(timer.current);
        timer.current = undefined;
      }
    }, REVEAL_MS);
  }, []);

  return { shown, reveal };
}

export default function IndexGrid({ light = false }: IndexGridProps) {
  const [open, setOpen] = useState<Open | null>(null);
  // Tile that is flying back into the grid; kept above the fading backdrop until it lands
  const [returning, setReturning] = useState<string | null>(null);
  const { shown, reveal } = useRevealQueue();
  usePreloadZoomed();
  const openItem = open ? items[open.index] : null;
  const viewer = useRef<HTMLDivElement>(null);
  // Once you scroll away from the picture you opened, it no longer flies back into the grid
  const [detached, setDetached] = useState(false);
  // How many times the full list is repeated in the viewer; grows as you near the end
  const [rounds, setRounds] = useState(2);

  const openAt = (next: Open) => {
    setDetached(false);
    setRounds(2);
    setOpen(next);
  };

  const close = useCallback(() => {
    if (!open) return;
    if (detached) {
      // Find the picture nearest the middle of the screen and show its tile once the viewer fades
      const middle = window.innerHeight / 2;
      let nearest: number | null = null;
      let best = Infinity;
      viewer.current?.querySelectorAll<HTMLElement>("[data-index]").forEach((el) => {
        const r = el.getBoundingClientRect();
        const d = Math.abs(r.top + r.height / 2 - middle);
        if (d < best) {
          best = d;
          nearest = Number(el.dataset.index);
        }
      });
      if (nearest !== null) {
        const src = items[nearest].src;
        requestAnimationFrame(() =>
          document.querySelector(`[data-tile="${CSS.escape(src)}"]`)?.scrollIntoView({ block: "center" }),
        );
      }
    } else {
      setReturning(items[open.index].src);
    }
    setOpen(null);
  }, [open, detached]);

  // Add another round of pictures whenever the end comes within a couple of screens
  const sentinel = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = sentinel.current;
    if (!open || !el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setRounds((r) => r + 1);
      },
      { root: viewer.current, rootMargin: "200% 0px" },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [open, rounds]);

  // Esc closes, and the page can't scroll while zoomed in
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
    };
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKey);
    };
  }, [open, close]);

  return (
    <MotionConfig reducedMotion="user">
      <div className={`p-3 sm:p-5 ${light ? "dim-in-dark bg-background" : "min-h-svh bg-[#141414]"}`}>
        {/* On the homepage the grid sits below the fold, so nothing there needs priority */}
        <div className="mx-auto flex max-w-[640px] gap-3">
          {toColumns(items, COLUMNS).map((column, c) => (
            <div key={c} className="flex min-w-0 flex-1 flex-col gap-3">
              {column.map(({ item, index }) => {
                const id = item.src;
                return (
                  <motion.button
                    key={item.src}
                    layoutId={id}
                    data-tile={id}
                    // Counted in Visitors analytics, with which item was opened
                    data-visitors-event="open_gallery_item"
                    data-visitors-item={item.alt}
                    type="button"
                    onClick={(e) =>
                      openAt({ index, thumb: e.currentTarget.querySelector("img")?.currentSrc })
                    }
                    onLayoutAnimationComplete={() => setReturning((r) => (r === id ? null : r))}
                    initial={{ opacity: 0, y: 24 }}
                    animate={shown.has(id) ? { opacity: 1, y: 0 } : { opacity: 0, y: 24 }}
                    onViewportEnter={() => reveal(id, index)}
                    viewport={{ once: true, amount: 0.1 }}
                    transition={{
                      layout: ZOOM,
                      default: { duration: 0.6, ease: EASE_OUT },
                    }}
                    className={`group relative block w-full cursor-default overflow-hidden ${
                      light ? "bg-surface" : "bg-[#1c1c1c]"
                    }`}
                    style={{ aspectRatio: `${item.width} / ${item.height}`, zIndex: returning === id ? 60 : 0 }}
                    aria-label={`Open ${item.alt}`}
                  >
                    <div className="h-full w-full transition-transform duration-500 ease-out group-hover:scale-[1.01]">
                      <Media item={item} sizes="(min-width: 680px) 314px, 50vw" priority={!light && index < 4} />
                    </div>
                  </motion.button>
                );
              })}
            </div>
          ))}
        </div>

        <AnimatePresence>
          {open && openItem && (
            <motion.div
              key="backdrop"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.3 }}
              onClick={close}
              className={`fixed inset-0 z-50 cursor-default backdrop-blur-xl ${light ? "bg-background/50" : "bg-black/40"}`}
            />
          )}
        </AnimatePresence>

        <AnimatePresence>
          {open && openItem && (
            <div
              key="zoomed"
              ref={viewer}
              role="dialog"
              aria-modal="true"
              aria-label={openItem.alt}
              onClick={close}
              onScroll={(e) => {
                if (!detached && e.currentTarget.scrollTop > 40) setDetached(true);
              }}
              className="fixed inset-0 z-[55] cursor-default snap-y snap-mandatory overflow-y-auto overscroll-contain"
            >
              {/* Every picture from the clicked one onward, repeated round after round.
                  Each fills one screen and the scroll stops on every one, like a feed. */}
              <div className="flex flex-col">
                {Array.from({ length: rounds * items.length }, (_, n) => {
                  const index = (open.index + n) % items.length;
                  const item = items[index];
                  const first = n === 0;
                  const style = {
                    aspectRatio: `${item.width} / ${item.height}`,
                    width: `min(92vw, calc(88svh * ${item.width / item.height}))`,
                    backgroundImage: first && open.thumb ? `url("${open.thumb}")` : undefined,
                  };
                  // The opened picture zooms out of its tile. After you scroll away it is
                  // remounted without the link, so closing never flies it back from off-screen.
                  const slide = "flex h-svh shrink-0 snap-center snap-always items-center justify-center px-4";
                  if (first && !detached) {
                    return (
                      <div key="opened" className={slide}>
                        <motion.div
                          data-index={index}
                          layoutId={item.src}
                          transition={{ layout: ZOOM }}
                          className="shrink-0 overflow-hidden bg-cover"
                          style={style}
                        >
                          <Media item={item} sizes={ZOOM_SIZES} priority decoding="sync" />
                        </motion.div>
                      </div>
                    );
                  }
                  return (
                    <div key={first ? "opened-detached" : n} className={slide}>
                      <div
                        data-index={index}
                        className={`shrink-0 overflow-hidden bg-cover ${light ? "bg-surface" : "bg-[#1c1c1c]"}`}
                        style={style}
                      >
                        <Media item={item} sizes={ZOOM_SIZES} />
                      </div>
                    </div>
                  );
                })}
                <div ref={sentinel} aria-hidden className="h-px w-full" />
              </div>
            </div>
          )}
        </AnimatePresence>
      </div>
    </MotionConfig>
  );
}
