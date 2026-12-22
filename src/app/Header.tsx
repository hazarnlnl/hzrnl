import Link from "next/link";

type HeaderProps = {
  // On the homepage the logo switches terminal mode instead of linking home
  onToggleTerminal?: () => void;
  terminal?: boolean;
};

// The goat is a mask filled with the text color, so it follows light, dark and terminal mode.
// The glow sits on the outer span because a mask would cut it off.
const Logo = () => (
  <span aria-hidden className="terminal-logo block">
    <span className="block aspect-[480/245] h-6 bg-current [mask:url(/goat-logo.webp)_center/contain_no-repeat]" />
  </span>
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
