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
  const [activeHref, setActiveHref] = useState("#home");

  useEffect(() => {
    const updateNavbar = () => {
      setScrolled(window.scrollY > 24);

      const atBottom =
        window.scrollY > 0 &&
        window.scrollY + window.innerHeight >=
          document.documentElement.scrollHeight - 2;

      let current = "#home";

      for (const [, href] of navItems) {
        const section = document.getElementById(href.slice(1));

        if (
          section &&
          (atBottom || section.getBoundingClientRect().top <= 96)
        ) {
          current = href;
        }
      }

      setActiveHref(current);
    };

    updateNavbar();

    window.addEventListener("scroll", updateNavbar, {
      passive: true,
    });
    window.addEventListener("resize", updateNavbar);

    return () => {
      window.removeEventListener("scroll", updateNavbar);
      window.removeEventListener("resize", updateNavbar);
    };
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300
        lg:pointer-events-none lg:bg-transparent lg:pt-3
        lg:!border-none lg:!shadow-none ${
          scrolled
            ? "max-lg:bg-[#050505] max-lg:border-b max-lg:border-white/5 max-lg:shadow-[0_10px_30px_rgba(0,0,0,0.4)]"
            : "max-lg:bg-[#050505] max-lg:border-b max-lg:border-transparent"
        }`}
    >
      <nav
        aria-label="Main navigation"
        className={`container flex min-h-20 items-center justify-between
          lg:pointer-events-auto lg:mx-auto lg:min-h-16
          lg:w-[calc(100%_-_3rem)] lg:max-w-5xl
          lg:rounded-full lg:border lg:px-8
          lg:backdrop-blur-xl lg:transition-all lg:duration-300 ${
            scrolled
              ? "lg:border-white/15 lg:bg-[#111111]/95 lg:shadow-[0_12px_36px_rgba(0,0,0,0.5)]"
              : "lg:border-white/10 lg:bg-[#141414]/90 lg:shadow-[0_8px_26px_rgba(0,0,0,0.3)]"
          }`}
      >
        {/* Logo */}
        <a
          href="#home"
          className="font-display text-xl font-black uppercase
            tracking-[0.08em] lg:shrink-0 lg:text-2xl
            lg:font-bold lg:normal-case lg:tracking-tight"
        >
          <span className="text-white">Kishor</span>
        </a>

        {/* Desktop Navigation */}
        <div
          className="hidden items-center justify-between gap-4
            lg:ml-28 lg:flex lg:flex-1 xl:ml-36"
        >
          {navItems.map(([label, href]) => (
            <a
              key={label}
              href={href}
              aria-current={activeHref === href ? "location" : undefined}
              className={`rounded-sm py-3 text-base font-medium
                transition-colors duration-200 hover:text-accent
                focus-visible:outline focus-visible:outline-2
                focus-visible:outline-offset-4
                focus-visible:outline-accent ${
                  activeHref === href ? "text-accent" : "text-white/85"
                }`}
            >
              {label}
            </a>
          ))}
        </div>

        {/* Mobile Menu Button */}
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

      {/* Mobile Navigation */}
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
