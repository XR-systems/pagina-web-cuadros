import Image from "next/image";

const rooms = [
  {
    label: "Oficina",
    image: "/images/lifestyle/luxury-life.jpg",
    quote: "El Luxury Life transforma completamente el ambiente de cualquier espacio de trabajo.",
  },
  {
    label: "Sala",
    image: "/images/lifestyle/mandala-dream.jpg",
    quote: "El Mandala Dream le da vida y energía a cualquier sala.",
  },
  {
    label: "Sala",
    image: "/images/lifestyle/neon-city.jpg",
    quote: "El Neon City convierte una pared ordinaria en el centro de atención del cuarto.",
  },
];

export default function Lifestyle() {
  return (
    <section className="py-24 bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-20">
          <p className="text-[10px] tracking-[0.5em] uppercase text-zinc-400 mb-4">
            En el hogar
          </p>
          <h2 className="text-4xl sm:text-5xl font-light text-black tracking-tight mb-5">
            Eleva cada espacio
          </h2>
          <p className="text-base text-zinc-400 max-w-sm mx-auto">
            Desde salas hasta oficinas — Glassart LM transforma cualquier rincón en una galería.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {rooms.map((room, i) => (
            <div key={i} className="group flex flex-col">
              <div className="relative aspect-[4/3] overflow-hidden">
                <Image
                  src={room.image}
                  alt={`Cuadro de vidrio en ${room.label}`}
                  fill
                  sizes="(max-width: 768px) 100vw, 33vw"
                  className="object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <span className="absolute top-4 left-4 bg-white/80 backdrop-blur-sm text-black text-[9px] tracking-[0.35em] uppercase px-2.5 py-1 font-medium">
                  {room.label}
                </span>
              </div>

              <div className="pt-5 pb-2 border-b border-zinc-100">
                <p className="text-sm text-zinc-600 leading-relaxed italic">
                  &ldquo;{room.quote}&rdquo;
                </p>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-20 border border-zinc-100 p-12 sm:p-16 text-center">
          <p className="text-2xl sm:text-3xl font-light text-black tracking-tight max-w-lg mx-auto leading-snug">
            Arte que habla por sí solo.{" "}
            <span className="text-zinc-400">
              Diseñado para durar toda la vida.
            </span>
          </p>
        </div>
      </div>
    </section>
  );
}
