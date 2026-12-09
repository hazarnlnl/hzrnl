import Link from "next/link";

const LINK_CLASS = "transition-opacity duration-150 hover:opacity-50";

// Logo on the left (goes home), links in the center
export default function Header() {
  return (
    <header className="relative mt-8 flex w-full justify-center self-start text-[13px] leading-[18px] font-semibold text-[#262626] sm:mt-9">
      <Link href="/" aria-label="Hazar nl, home" className="absolute top-1/2 -left-2 -translate-y-1/2 p-2 sm:-left-1">
        {/* Same height as the capital letters of the links, so it reads as part of the same line */}
        <svg viewBox="0 0 1181 607" aria-hidden className="block h-[10px] w-auto fill-black">
          <path d="M701 21 975 0 804 188 1159 122 1181 252 722 293 1005 510 645 540 554 369 339 607H20L392 341 15 402 0 338 428 253 341 96H477L555 189Z" />
        </svg>
      </Link>
      <nav className="flex gap-4 tracking-[-0.04em]">
        <Link href="/about" className={LINK_CLASS}>
          About
        </Link>
        <a href="https://t.me/hzrnl" target="_blank" rel="noopener noreferrer" className={LINK_CLASS}>
          Contact
        </a>
      </nav>
    </header>
  );
}
