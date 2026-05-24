import Link from "next/link";

const schedule = [
  { days: "Lunes – Jueves", hours: "13:00 – 00:00" },
  { days: "Viernes – Sábado", hours: "13:00 – 01:00" },
  { days: "Domingo", hours: "13:00 – 23:00" },
];

const kitchenClose = [
  { days: "Mediodía", hours: "Hasta las 16:00" },
  { days: "Noche", hours: "Hasta las 23:00 (D–J) / 23:30 (V–S)" },
];

export default function ContactoPage() {
  return (
    <main className="min-h-screen pt-16">
      {/* ── HEADER ─────────────────────────────────────────────────── */}
      <section className="py-20 px-6 bg-carbon-light border-b border-cream/10">
        <div className="max-w-6xl mx-auto">
          <p className="text-terra text-[11px] uppercase tracking-[0.4em] mb-4">
            Encuéntranos
          </p>
          <h1 className="font-serif text-5xl md:text-6xl text-cream">
            Contacto
          </h1>
        </div>
      </section>

      {/* ── DATOS + MAPA ───────────────────────────────────────────── */}
      <section className="py-16 px-6">
        <div className="max-w-6xl mx-auto grid lg:grid-cols-2 gap-12">
          {/* Info */}
          <div className="space-y-10">
            {/* Dirección */}
            <div>
              <p className="text-[10px] uppercase tracking-[0.3em] text-terra mb-4">
                Dirección
              </p>
              <address className="not-italic">
                <p className="font-serif text-2xl text-cream mb-1">
                  Calle Corredera Alta de San Pablo, 14
                </p>
                <p className="text-cream/50">
                  28004 Madrid — Barrio de Malasaña
                </p>
                <a
                  href="https://maps.google.com/?q=Calle+Corredera+Alta+de+San+Pablo+14+Madrid"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-block mt-3 text-terra text-[11px] uppercase tracking-[0.2em] border-b border-terra/40 pb-0.5 hover:border-terra transition-colors"
                >
                  Abrir en Google Maps →
                </a>
              </address>
            </div>

            {/* Teléfono y email */}
            <div>
              <p className="text-[10px] uppercase tracking-[0.3em] text-terra mb-4">
                Contacto directo
              </p>
              <div className="space-y-2">
                <p>
                  <a
                    href="tel:+34910123456"
                    className="font-serif text-xl text-cream hover:text-terra transition-colors"
                  >
                    +34 910 123 456
                  </a>
                </p>
                <p>
                  <a
                    href="mailto:hola@barranortemadrid.com"
                    className="text-cream/50 text-sm hover:text-cream transition-colors"
                  >
                    hola@barranortemadrid.com
                  </a>
                </p>
              </div>
            </div>

            {/* Horario */}
            <div>
              <p className="text-[10px] uppercase tracking-[0.3em] text-terra mb-4">
                Horario
              </p>
              <table className="w-full text-sm">
                <tbody className="divide-y divide-cream/8">
                  {schedule.map((row) => (
                    <tr key={row.days}>
                      <td className="py-3 text-cream/50 pr-8">{row.days}</td>
                      <td className="py-3 text-cream">{row.hours}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
              <p className="text-cream/25 text-xs mt-3">
                Festivos con horario especial. Consulta en redes sociales.
              </p>
            </div>

            {/* Cierre de cocina */}
            <div>
              <p className="text-[10px] uppercase tracking-[0.3em] text-terra mb-4">
                Cierre de cocina
              </p>
              <table className="w-full text-sm">
                <tbody className="divide-y divide-cream/8">
                  {kitchenClose.map((row) => (
                    <tr key={row.days}>
                      <td className="py-3 text-cream/50 pr-8">{row.days}</td>
                      <td className="py-3 text-cream">{row.hours}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* Cómo llegar */}
            <div>
              <p className="text-[10px] uppercase tracking-[0.3em] text-terra mb-4">
                Cómo llegar
              </p>
              <ul className="space-y-2 text-sm text-cream/50">
                <li>
                  <strong className="text-cream/80">Metro:</strong> Tribunal
                  (L10) · Noviciado (L2) — 3 min a pie
                </li>
                <li>
                  <strong className="text-cream/80">Bus:</strong> Líneas 3, 40,
                  149 — parada Fuencarral / Corredera Alta
                </li>
                <li>
                  <strong className="text-cream/80">Parking:</strong> Parking
                  Fuencarral (150m), calle con zona azul
                </li>
              </ul>
            </div>
          </div>

          {/* Mapa embed */}
          <div className="lg:sticky lg:top-24 h-fit">
            <div className="relative aspect-[4/3] overflow-hidden border border-cream/10">
              <iframe
                src="https://www.openstreetmap.org/export/embed.html?bbox=-3.7068%2C40.4198%2C-3.6968%2C40.4258&layer=mapnik&marker=40.4228%2C-3.7018"
                width="100%"
                height="100%"
                style={{ border: 0, filter: "invert(90%) hue-rotate(180deg)" }}
                loading="lazy"
                title="Ubicación de Barra Norte en Madrid"
                allowFullScreen
              />
            </div>
            <p className="text-cream/20 text-xs mt-2 text-center">
              Calle Corredera Alta de San Pablo, 14 · Malasaña · Madrid
            </p>
          </div>
        </div>
      </section>

      {/* ── RESERVAS CTA ───────────────────────────────────────────── */}
      <section className="py-16 px-6 bg-carbon-light border-t border-cream/10">
        <div className="max-w-6xl mx-auto flex flex-col md:flex-row justify-between items-center gap-8">
          <div>
            <h2 className="font-serif text-2xl text-cream mb-2">
              ¿Prefieres reservar online?
            </h2>
            <p className="text-cream/40 text-sm">
              Confirmación inmediata con número de referencia.
            </p>
          </div>
          <Link
            href="/reservas"
            className="shrink-0 px-8 py-4 border border-terra text-terra text-[11px] uppercase tracking-[0.2em] hover:bg-terra hover:text-cream transition-all duration-200"
          >
            Hacer reserva
          </Link>
        </div>
      </section>
    </main>
  );
}
