"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";

const links = [
  { href: "/carta", label: "Carta" },
  { href: "/reservas", label: "Reservas" },
  { href: "/nosotros", label: "Nosotros" },
  { href: "/contacto", label: "Contacto" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const pathname = usePathname();
  const isHome = pathname === "/";

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", handler, { passive: true });
    return () => window.removeEventListener("scroll", handler);
  }, []);

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setOpen(false);
  }, [pathname]);

  const navBg =
    isHome && !scrolled
      ? "bg-transparent"
      : "bg-carbon/95 backdrop-blur-md border-b border-cream/10";

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${navBg}`}
    >
      <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">
        {/* Logo */}
        <Link
          href="/"
          className="font-serif text-lg tracking-[0.25em] text-cream uppercase hover:text-terra transition-colors"
        >
          Barra Norte
        </Link>

        {/* Desktop nav */}
        <nav className="hidden md:flex items-center gap-8">
          {links.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              className={`text-xs uppercase tracking-[0.2em] transition-colors ${
                pathname === l.href
                  ? "text-terra"
                  : "text-cream/60 hover:text-cream"
              }`}
            >
              {l.label}
            </Link>
          ))}
          <Link
            href="/reservas"
            className="ml-2 px-5 py-2 border border-terra text-terra text-xs uppercase tracking-[0.2em] hover:bg-terra hover:text-cream transition-all duration-200"
          >
            Reservar
          </Link>
        </nav>

        {/* Mobile hamburger */}
        <button
          className="md:hidden text-cream p-1"
          onClick={() => setOpen(!open)}
          aria-label={open ? "Cerrar menú" : "Abrir menú"}
        >
          <svg
            className="w-6 h-6"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            {open ? (
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={1.5}
                d="M6 18L18 6M6 6l12 12"
              />
            ) : (
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={1.5}
                d="M4 6h16M4 12h16M4 18h16"
              />
            )}
          </svg>
        </button>
      </div>

      {/* Mobile menu */}
      <div
        className={`md:hidden overflow-hidden transition-all duration-300 ${
          open ? "max-h-64 opacity-100" : "max-h-0 opacity-0"
        } bg-carbon border-t border-cream/10`}
      >
        <nav className="flex flex-col px-6 py-6 gap-5">
          {links.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              className={`text-xs uppercase tracking-[0.2em] transition-colors ${
                pathname === l.href ? "text-terra" : "text-cream/60"
              }`}
            >
              {l.label}
            </Link>
          ))}
          <Link
            href="/reservas"
            className="mt-2 inline-block w-full text-center px-5 py-3 border border-terra text-terra text-xs uppercase tracking-[0.2em] hover:bg-terra hover:text-cream transition-all"
          >
            Reservar mesa
          </Link>
        </nav>
      </div>
    </header>
  );
}
