import { useEffect, useState } from "react";
import { icons } from "../../constants/icons";

const navItems = [
  ["Home", "#home"],
  ["About", "#about"],
  ["Skills", "#skills"],
  ["Projects", "#projects"],
  ["Certifications", "#certifications"],
  ["Education", "#education"],
  ["Contact", "#contact"],
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-[#050505] border-b border-white/5 shadow-[0_10px_30px_rgba(0,0,0,0.4)]"
          : "bg-[#050505] border-b border-transparent shadow-none"
      }`}
    >
      <nav className="container flex min-h-20 items-center justify-between">
        <a
          href="#home"
          className="font-display text-xl font-black uppercase tracking-[0.08em]"
        >
          <span className="text-white">Kishor</span>
        </a>

        <div className="hidden items-center gap-7 lg:flex">
          {navItems.map(([label, href]) => (
            <a
              key={label}
              href={href}
              className="text-xs font-extrabold uppercase tracking-[0.14em] text-muted transition hover:text-accent"
            >
              {label}
            </a>
          ))}
        </div>

        <button
          type="button"
          className="grid h-11 w-11 place-items-center rounded-full border border-line text-white lg:hidden"
          onClick={() => setOpen((value) => !value)}
          aria-label="Toggle navigation"
          aria-expanded={open}
        >
          {open ? <icons.close /> : <icons.menu />}
        </button>
      </nav>

      {open ? (
        <div className="border-t border-line bg-ink/95 px-4 py-4 backdrop-blur-xl lg:hidden">
          <div className="container grid gap-2">
            {navItems.map(([label, href]) => (
              <a
                key={label}
                href={href}
                onClick={() => setOpen(false)}
                className="rounded-xl px-3 py-3 text-sm font-extrabold uppercase tracking-[0.12em] text-muted transition hover:bg-white/[0.04] hover:text-accent"
              >
                {label}
              </a>
            ))}
          </div>
        </div>
      ) : null}
    </header>
  );
}
