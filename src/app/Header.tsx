import Link from "next/link";

const LINK_CLASS = "transition-opacity duration-150 hover:opacity-50";

// One row: logo on the left (goes home), links in the center, both centered on the same line
export default function Header() {
  return (
    // Top gap matches the logo's left gap: 16px on phones, 20px from sm up
    <header className="mt-4 grid w-full grid-cols-[1fr_auto_1fr] items-center self-start text-[13px] leading-[18px] font-semibold text-[#262626] sm:mt-5">
      <Link href="/" aria-label="Hazar nl, home" className="-my-2 -ml-2 justify-self-start p-2 sm:-ml-1">
        <svg viewBox="0 0 1181 607" aria-hidden className="block h-[18px] w-auto fill-black">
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
