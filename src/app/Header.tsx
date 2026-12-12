import Link from "next/link";

type HeaderProps = {
  // On the homepage the logo switches terminal mode instead of linking home
  onToggleTerminal?: () => void;
  terminal?: boolean;
};

const Logo = () => (
  <svg viewBox="0 0 1181 607" aria-hidden className="terminal-logo block h-[18px] w-auto fill-current">
    <path d="M701 21 975 0 804 188 1159 122 1181 252 722 293 1005 510 645 540 554 369 339 607H20L392 341 15 402 0 338 428 253 341 96H477L555 189Z" />
  </svg>
);

// Just the logo, its left edge lined up with the text column below
export default function Header({ onToggleTerminal, terminal = false }: HeaderProps) {
  return (
    <header className="mt-4 flex w-full max-w-[395px] items-center self-start sm:mt-5">
      {onToggleTerminal ? (
        <button
          type="button"
          onClick={onToggleTerminal}
          aria-pressed={terminal}
          aria-label="Terminal mode"
          className="-m-2 cursor-pointer p-2"
        >
          <Logo />
        </button>
      ) : (
        <Link href="/" aria-label="Hazar nl, home" className="-m-2 p-2">
          <Logo />
        </Link>
      )}
    </header>
  );
}
