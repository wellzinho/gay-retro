"use client";

import { useEffect, useState } from "react";

const navLinks = [
  { label: "Experiencias", href: "#experiencias" },
  { label: "Quem somos", href: "#quem-somos" },
  { label: "FAQ", href: "#faq" },
  { label: "Guia gratis", href: "#hero" },
];

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [menuOpen]);

  return (
    <header className="sticky top-0 z-50 w-full">
      <div
        className={`flex h-[72px] items-center justify-between px-5 transition-all duration-300 md:h-[88px] md:px-10 xl:px-20 ${
          scrolled
            ? "bg-white/70 backdrop-blur-[10px] shadow-sm"
            : "bg-white/40 backdrop-blur-[10px]"
        }`}
      >
        <a
          href="#hero"
          className="font-roboto-slab text-lg font-bold tracking-[-0.44px] text-black md:text-[22px]"
        >
          Rio Gay Guide
        </a>

        <nav
          className="hidden items-center gap-8 font-manrope text-base font-semibold text-[#090909] lg:flex"
          aria-label="Navegação principal"
        >
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="transition-colors duration-200 hover:text-green-vivo-300 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-green-vivo-300"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <a
            href="#experiencias"
            className="hidden rounded-full bg-green-vivo-300 px-6 py-3 font-manrope text-base font-extrabold text-white transition-all duration-300 hover:-translate-y-0.5 hover:bg-green-vivo-500 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-green-vivo-300 sm:inline-flex"
          >
            Reservar
          </a>

          <button
            type="button"
            className="flex h-10 w-10 flex-col items-center justify-center gap-1.5 lg:hidden"
            aria-label={menuOpen ? "Fechar menu" : "Abrir menu"}
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen((open) => !open)}
          >
            <span
              className={`block h-0.5 w-5 bg-night-300 transition-transform duration-300 ${menuOpen ? "translate-y-2 rotate-45" : ""}`}
            />
            <span
              className={`block h-0.5 w-5 bg-night-300 transition-opacity duration-300 ${menuOpen ? "opacity-0" : ""}`}
            />
            <span
              className={`block h-0.5 w-5 bg-night-300 transition-transform duration-300 ${menuOpen ? "-translate-y-2 -rotate-45" : ""}`}
            />
          </button>
        </div>
      </div>

      <div
        className="h-1 w-full"
        style={{
          backgroundImage:
            "linear-gradient(90deg, rgb(228, 3, 3) 0%, rgb(255, 140, 0) 20%, rgb(252, 223, 21) 40%, rgb(30, 114, 27) 60%, rgb(4, 89, 217) 80%, rgb(117, 7, 135) 100%)",
        }}
        aria-hidden="true"
      />

      {menuOpen && (
        <div className="fixed inset-0 top-[73px] z-40 bg-white/95 backdrop-blur-md lg:hidden">
          <nav
            className="flex flex-col gap-6 px-5 py-8 font-manrope text-lg font-semibold"
            aria-label="Menu mobile"
          >
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMenuOpen(false)}
                className="border-b border-green-vivo-100 pb-4"
              >
                {link.label}
              </a>
            ))}
            <a
              href="#experiencias"
              onClick={() => setMenuOpen(false)}
              className="mt-4 inline-flex items-center justify-center rounded-full bg-green-vivo-300 px-6 py-3 font-extrabold text-white"
            >
              Reservar
            </a>
          </nav>
        </div>
      )}
    </header>
  );
}
