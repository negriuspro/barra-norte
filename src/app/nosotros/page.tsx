import Link from "next/link";

const team = [
  {
    name: "Rodrigo Fuentes",
    role: "Chef ejecutivo",
    bio: "Formado en el País Vasco y con paso por restaurantes con estrella en Madrid y Barcelona. Rodrigo volvió a la cocina más honesta en 2019 para abrir Barra Norte.",
    img: "https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=600&q=80&auto=format&fit=crop&face",
  },
  {
    name: "Carla Miró",
    role: "Sumiller & sala",
    bio: "Especialista en vinos naturales y biodinámicos de la Península. Selecciona cada botella de la carta de vinos después de visitar personalmente al viticultor.",
    img: "https://images.unsplash.com/photo-1508214751196-bcfd4ca60f91?w=600&q=80&auto=format&fit=crop&face",
  },
  {
    name: "Marcos Abad",
    role: "Jefe de barra",
    bio: "Bartender y cocinero de vocación. Diseña los fermentados y kombuchas de la casa, y gestiona la cocina en abierto cuando el ritmo del servicio lo exige.",
    img: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=600&q=80&auto=format&fit=crop&face",
  },
];

const values = [
  {
    icon: "↻",
    title: "Temporada",
    text: "La carta cambia con el mercado. Si no está en temporada, no está en el plato.",
  },
  {
    icon: "◎",
    title: "Cocina en abierto",
    text: "La barra da al fuego. Sin paredes ni secretos entre la cocina y el comensal.",
  },
  {
    icon: "⌘",
    title: "Viticultores locales",
    text: "Todos nuestros vinos vienen de productores que visitamos en persona al menos una vez al año.",
  },
  {
    icon: "◈",
    title: "Cero desperdicio",
    text: "Los fondos de la jornada anterior son el inicio del siguiente plato. Aquí no se tira nada.",
  },
];

export default function NosotrosPage() {
  return (
    <main className="min-h-screen pt-16">
      {/* ── HEADER ─────────────────────────────────────────────────── */}
      <section className="relative py-32 px-6 overflow-hidden">
        <div
          className="absolute inset-0"
          style={{
            backgroundImage:
              "url('https://images.unsplash.com/photo-1605522469906-3fe226b356bc?w=1920&q=60&auto=format&fit=crop')",
            backgroundSize: "cover",
            backgroundPosition: "center 40%",
          }}
        />
        <div className="absolute inset-0 bg-carbon/80" />
        <div className="relative z-10 max-w-6xl mx-auto">
          <p className="text-terra text-[11px] uppercase tracking-[0.4em] mb-4">
            Quiénes somos
          </p>
          <h1 className="font-serif text-5xl md:text-7xl text-cream leading-tight max-w-2xl">
            Una cocina honesta
            <br />
            <em className="text-terra not-italic">sin secretos</em>
          </h1>
        </div>
      </section>

      {/* ── HISTORIA ───────────────────────────────────────────────── */}
      <section className="py-28 px-6">
        <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-16 items-start">
          <div>
            <p className="text-terra text-[11px] uppercase tracking-[0.4em] mb-5">
              La historia
            </p>
            <h2 className="font-serif text-4xl text-cream mb-8 leading-tight">
              Nació de una barra,
              <br />
              una hoguera y una apuesta
            </h2>
            <div className="space-y-5 text-cream/50 leading-relaxed">
              <p>
                Barra Norte abrió en 2019 en una antigua carpintería de Malasaña.
                Rodrigo Fuentes y Carla Miró compraron el local con la idea
                clara: construir una barra que diera directamente al fuego, para
                que el comensal pudiera ver cómo se cocinaba su plato.
              </p>
              <p>
                El proyecto empezó pequeño: cuatro tapas, dos vinos de bodega y
                una carta que cambiaba cada semana según lo que el mercado
                ofrecía. En menos de seis meses la lista de espera se extendía
                hasta tres semanas.
              </p>
              <p>
                Hoy Barra Norte mantiene la misma filosofía del primer día:
                ingredientes de temporada, vinos de viticultores que cuidan la
                tierra, y una cocina sin paredes que oculten el proceso.
              </p>
            </div>
          </div>
          <div className="space-y-4">
            <div className="aspect-[4/3] overflow-hidden">
              <img
                src="https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=800&q=80&auto=format&fit=crop"
                alt="La barra de Barra Norte"
                className="w-full h-full object-cover"
                loading="lazy"
              />
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="border border-cream/10 p-6 text-center">
                <p className="font-serif text-4xl text-terra mb-1">2019</p>
                <p className="text-cream/30 text-xs uppercase tracking-widest">
                  Apertura
                </p>
              </div>
              <div className="border border-cream/10 p-6 text-center">
                <p className="font-serif text-4xl text-terra mb-1">+40</p>
                <p className="text-cream/30 text-xs uppercase tracking-widest">
                  Productores
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── FILOSOFÍA ──────────────────────────────────────────────── */}
      <section className="py-28 px-6 bg-carbon-light">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <p className="text-terra text-[11px] uppercase tracking-[0.4em] mb-4">
              Lo que nos guía
            </p>
            <h2 className="font-serif text-4xl md:text-5xl text-cream">
              Filosofía de cocina
            </h2>
          </div>

          <div className="grid sm:grid-cols-2 md:grid-cols-4 gap-px bg-cream/5">
            {values.map((v) => (
              <div key={v.title} className="bg-carbon p-8">
                <span className="text-terra text-2xl block mb-5">{v.icon}</span>
                <h3 className="font-serif text-lg text-cream mb-3">{v.title}</h3>
                <p className="text-cream/40 text-sm leading-relaxed">{v.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── EQUIPO ─────────────────────────────────────────────────── */}
      <section className="py-28 px-6">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <p className="text-terra text-[11px] uppercase tracking-[0.4em] mb-4">
              Las personas detrás
            </p>
            <h2 className="font-serif text-4xl md:text-5xl text-cream">
              El equipo
            </h2>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {team.map((member) => (
              <div key={member.name} className="group">
                <div className="aspect-[3/4] overflow-hidden mb-6">
                  <img
                    src={member.img}
                    alt={member.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                    loading="lazy"
                  />
                </div>
                <p className="text-[10px] uppercase tracking-[0.3em] text-terra mb-1">
                  {member.role}
                </p>
                <h3 className="font-serif text-xl text-cream mb-3">
                  {member.name}
                </h3>
                <p className="text-cream/40 text-sm leading-relaxed">
                  {member.bio}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── CTA ────────────────────────────────────────────────────── */}
      <section className="py-20 px-6 bg-carbon-light text-center">
        <p className="text-terra text-[11px] uppercase tracking-[0.4em] mb-4">
          Conoce el local
        </p>
        <h2 className="font-serif text-3xl text-cream mb-6">
          La mejor forma de conocernos es sentarse en la barra
        </h2>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Link
            href="/reservas"
            className="px-8 py-4 bg-terra text-cream text-[11px] uppercase tracking-[0.2em] hover:bg-terra-dark transition-colors"
          >
            Reservar mesa
          </Link>
          <Link
            href="/contacto"
            className="px-8 py-4 border border-cream/20 text-cream/60 text-[11px] uppercase tracking-[0.2em] hover:border-cream/40 hover:text-cream transition-all"
          >
            Cómo llegar
          </Link>
        </div>
      </section>
    </main>
  );
}
