import Link from "next/link";

export default function Home() {
  return (
    <main>
      {/* ── HERO ───────────────────────────────────────────────────── */}
      <section className="relative h-screen flex items-center justify-center overflow-hidden">
        {/* Video background — replace /videos/hero.mp4 with your clip */}
        <video
          autoPlay
          muted
          loop
          playsInline
          className="absolute inset-0 w-full h-full object-cover"
          poster="https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=1920&q=80&auto=format&fit=crop"
        >
          <source src="/videos/hero.mp4" type="video/mp4" />
        </video>

        {/* Gradient overlay */}
        <div className="absolute inset-0 bg-gradient-to-b from-carbon/70 via-carbon/50 to-carbon" />

        {/* Content */}
        <div className="relative z-10 text-center px-6 max-w-4xl mx-auto">
          <p className="text-terra text-[11px] uppercase tracking-[0.4em] mb-8">
            Madrid · Cocina en Abierto · Vinos Naturales
          </p>
          <h1 className="font-serif text-6xl md:text-7xl lg:text-8xl text-cream leading-[0.9] mb-8">
            Donde el
            <br />
            <em className="text-terra not-italic">fuego</em>
            <br />
            habla
          </h1>
          <p className="text-cream/60 text-base md:text-lg mb-12 max-w-md mx-auto leading-relaxed">
            Tapas honestas, vinos de pequeños viticultores y cocina en abierto.
            Ambiente industrial en Malasaña.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/reservas"
              className="px-8 py-4 bg-terra text-cream text-[11px] uppercase tracking-[0.2em] hover:bg-terra-dark transition-colors duration-200"
            >
              Reservar mesa
            </Link>
            <Link
              href="/carta"
              className="px-8 py-4 border border-cream/30 text-cream text-[11px] uppercase tracking-[0.2em] hover:border-cream transition-colors duration-200"
            >
              Ver la carta
            </Link>
          </div>
        </div>

        {/* Scroll indicator */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2">
          <span className="text-[10px] text-cream/25 uppercase tracking-[0.3em]">
            Scroll
          </span>
          <div className="w-px h-10 bg-gradient-to-b from-cream/25 to-transparent animate-pulse" />
        </div>
      </section>

      {/* ── FILOSOFÍA ──────────────────────────────────────────────── */}
      <section className="py-28 px-6">
        <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-16 md:gap-24 items-center">
          <div>
            <p className="text-terra text-[11px] uppercase tracking-[0.4em] mb-5">
              Nuestra filosofía
            </p>
            <h2 className="font-serif text-4xl md:text-5xl text-cream mb-7 leading-tight">
              Producto de mercado.
              <br />
              Fuego de leña.
            </h2>
            <p className="text-cream/50 leading-relaxed mb-5">
              En Barra Norte la barra da al fuego. Puedes ver cada gesto, cada
              flambeo, cada emplatado. Sin paredes que oculten la cocina ni
              secretos en los ingredientes.
            </p>
            <p className="text-cream/50 leading-relaxed mb-8">
              Trabajamos con productores locales, temporada a temporada, y
              elegimos vinos de viticultores que cuidan la tierra igual que
              nosotros cuidamos el plato.
            </p>
            <Link
              href="/nosotros"
              className="text-terra text-[11px] uppercase tracking-[0.2em] border-b border-terra/40 pb-1 hover:border-terra transition-colors"
            >
              Conócenos →
            </Link>
          </div>
          <div className="relative">
            <div className="aspect-[4/5] overflow-hidden">
              <img
                src="https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=800&q=80&auto=format&fit=crop"
                alt="Platos de la casa"
                className="w-full h-full object-cover"
                loading="lazy"
              />
            </div>
            <div className="absolute -bottom-4 -left-4 w-24 h-24 border-2 border-terra/30 pointer-events-none" />
          </div>
        </div>
      </section>

      {/* ── CARTA PREVIEW ──────────────────────────────────────────── */}
      <section className="py-28 px-6 bg-carbon-light">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <p className="text-terra text-[11px] uppercase tracking-[0.4em] mb-4">
              Lo que cocinamos
            </p>
            <h2 className="font-serif text-4xl md:text-5xl text-cream">
              Carta de temporada
            </h2>
          </div>

          <div className="grid md:grid-cols-3 gap-px bg-cream/5">
            {[
              {
                num: "06",
                label: "Tapas",
                desc: "Pequeñas porciones con gran sabor. Para compartir, hablar y repetir.",
              },
              {
                num: "06",
                label: "Vinos Naturales",
                desc: "Selección de vinos de pequeños viticultores españoles que cuidan la tierra.",
              },
              {
                num: "03",
                label: "Postres",
                desc: "El punto final. Dulce, cremoso y siempre elaborado en casa cada día.",
              },
            ].map((c) => (
              <Link
                key={c.label}
                href="/carta"
                className="bg-carbon p-10 group hover:bg-carbon-muted transition-colors duration-200 block"
              >
                <p className="text-terra/40 font-serif text-4xl mb-6">{c.num}</p>
                <h3 className="font-serif text-xl text-cream mb-3 group-hover:text-terra transition-colors">
                  {c.label}
                </h3>
                <p className="text-cream/40 text-sm leading-relaxed">{c.desc}</p>
              </Link>
            ))}
          </div>

          <div className="text-center mt-12">
            <Link
              href="/carta"
              className="inline-block px-8 py-4 border border-cream/20 text-cream text-[11px] uppercase tracking-[0.2em] hover:border-terra hover:text-terra transition-all duration-200"
            >
              Ver carta completa
            </Link>
          </div>
        </div>
      </section>

      {/* ── GALERÍA AMBIENTE ───────────────────────────────────────── */}
      <section className="py-28 px-6">
        <div className="max-w-6xl mx-auto">
          <div className="grid md:grid-cols-2 gap-3">
            <div className="aspect-video overflow-hidden">
              <img
                src="https://images.unsplash.com/photo-1555396273-367ea4eb4db5?w=900&q=80&auto=format&fit=crop"
                alt="Interior de Barra Norte"
                className="w-full h-full object-cover hover:scale-105 transition-transform duration-700"
                loading="lazy"
              />
            </div>
            <div className="grid grid-rows-2 gap-3">
              <div className="overflow-hidden">
                <img
                  src="https://images.unsplash.com/photo-1510812431401-41d2bd2722f3?w=700&q=80&auto=format&fit=crop"
                  alt="Selección de vinos naturales"
                  className="w-full h-full object-cover hover:scale-105 transition-transform duration-700"
                  loading="lazy"
                />
              </div>
              <div className="overflow-hidden">
                <img
                  src="https://images.unsplash.com/photo-1551218808-94e220e084d2?w=700&q=80&auto=format&fit=crop"
                  alt="Tapas de la casa"
                  className="w-full h-full object-cover hover:scale-105 transition-transform duration-700"
                  loading="lazy"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── CTA RESERVA ────────────────────────────────────────────── */}
      <section className="py-28 px-6 bg-carbon-light text-center">
        <div className="max-w-xl mx-auto">
          <p className="text-terra text-[11px] uppercase tracking-[0.4em] mb-5">
            ¿Te vienes?
          </p>
          <h2 className="font-serif text-4xl md:text-5xl text-cream mb-6">
            Reserva tu mesa
          </h2>
          <p className="text-cream/40 text-sm leading-relaxed mb-10">
            Confirmación inmediata. Cancela hasta 24 horas antes sin coste.
            Para grupos de más de 8 personas, llámanos directamente.
          </p>
          <Link
            href="/reservas"
            className="inline-block px-10 py-4 border border-terra text-terra text-[11px] uppercase tracking-[0.2em] hover:bg-terra hover:text-cream transition-all duration-200"
          >
            Hacer reserva
          </Link>
          <p className="mt-6 text-cream/25 text-xs">
            o llámanos al{" "}
            <a
              href="tel:+34910123456"
              className="underline hover:text-cream/50 transition-colors"
            >
              +34 910 123 456
            </a>
          </p>
        </div>
      </section>
    </main>
  );
}
