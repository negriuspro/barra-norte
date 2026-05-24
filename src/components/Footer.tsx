import Link from "next/link";

const navLinks = [
  { href: "/", label: "Inicio" },
  { href: "/carta", label: "Carta" },
  { href: "/reservas", label: "Reservas" },
  { href: "/nosotros", label: "Nosotros" },
  { href: "/contacto", label: "Contacto" },
];

export default function Footer() {
  return (
    <footer className="bg-carbon-light border-t border-cream/10 mt-auto">
      <div className="max-w-6xl mx-auto px-6 py-16 grid md:grid-cols-3 gap-12">
        {/* Brand */}
        <div>
          <p className="font-serif text-xl tracking-[0.25em] text-cream uppercase mb-3">
            Barra Norte
          </p>
          <p className="text-cream/40 text-sm leading-relaxed max-w-xs">
            Cocina honesta con fuego de leña, vinos naturales y ambiente
            industrial en el corazón de Madrid.
          </p>
          <div className="flex gap-4 mt-6">
            <a
              href="https://instagram.com"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Instagram"
              className="text-cream/30 hover:text-terra transition-colors"
            >
              <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
              </svg>
            </a>
            <a
              href="https://google.com/maps"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Google Maps"
              className="text-cream/30 hover:text-terra transition-colors"
            >
              <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z" />
              </svg>
            </a>
          </div>
        </div>

        {/* Nav */}
        <div>
          <h4 className="text-xs uppercase tracking-[0.2em] text-terra mb-5">
            Navegación
          </h4>
          <ul className="space-y-3">
            {navLinks.map((l) => (
              <li key={l.href}>
                <Link
                  href={l.href}
                  className="text-sm text-cream/40 hover:text-cream transition-colors"
                >
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Contact */}
        <div>
          <h4 className="text-xs uppercase tracking-[0.2em] text-terra mb-5">
            Encuéntranos
          </h4>
          <address className="not-italic text-sm text-cream/40 space-y-2 leading-relaxed">
            <p>Calle Corredera Alta de San Pablo, 14</p>
            <p>28004 Madrid — Malasaña</p>
            <p className="mt-4">
              <a
                href="tel:+34910123456"
                className="hover:text-cream transition-colors"
              >
                +34 910 123 456
              </a>
            </p>
            <p>
              <a
                href="mailto:hola@barranortemadrid.com"
                className="hover:text-cream transition-colors"
              >
                hola@barranortemadrid.com
              </a>
            </p>
          </address>
          <div className="mt-6 text-xs text-cream/30">
            <p>Lun – Jue: 13:00 – 00:00</p>
            <p>Vie – Sáb: 13:00 – 01:00</p>
            <p>Dom: 13:00 – 23:00</p>
          </div>
        </div>
      </div>

      <div className="border-t border-cream/5 py-6 px-6 max-w-6xl mx-auto flex flex-col md:flex-row justify-between items-center gap-2">
        <p className="text-xs text-cream/20">
          © {new Date().getFullYear()} Barra Norte. Madrid. Todos los derechos
          reservados.
        </p>
        <p className="text-xs text-cream/20">Hecho con fuego lento.</p>
      </div>
    </footer>
  );
}
