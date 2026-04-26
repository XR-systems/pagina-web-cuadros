const testimonials = [
  {
    name: "Rodrigo M.",
    location: "Los Mochis, Sinaloa",
    product: "Luxury Life — Grande",
    rating: 5,
    text: "Lo puse en la sala y todos mis amigos me preguntan dónde lo conseguí. La calidad del vidrio es increíble, los colores se ven mucho mejor que en foto. Sin duda vale la pena.",
    initials: "RM",
  },
  {
    name: "Daniela V.",
    location: "Los Mochis, Sinaloa",
    product: "Mandala Dream — Mediano",
    rating: 5,
    text: "Lo pedí para decorar mi cuarto y quedó perfecto. Me lo entregaron rápido y bien empacado. El cuadro tiene mucha profundidad, se ve elegante y muy diferente a lo que encuentras en cualquier tienda.",
    initials: "DV",
  },
];

function Stars({ count }: { count: number }) {
  return (
    <div className="flex gap-0.5">
      {Array.from({ length: count }).map((_, i) => (
        <svg key={i} className="w-3.5 h-3.5 text-black" viewBox="0 0 24 24" fill="currentColor">
          <path d="M12 2l2.4 7.4H22l-6.2 4.5 2.4 7.4L12 17 5.8 21.3l2.4-7.4L2 9.4h7.6L12 2z" />
        </svg>
      ))}
    </div>
  );
}

export default function Testimonials() {
  return (
    <section id="testimonios" className="py-24 bg-zinc-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <p className="text-[10px] tracking-[0.5em] uppercase text-zinc-400 mb-4">
            Lo que dicen
          </p>
          <h2 className="text-4xl sm:text-5xl font-light text-black tracking-tight">
            Clientes satisfechos
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-4xl mx-auto">
          {testimonials.map((t) => (
            <div
              key={t.name}
              className="bg-white p-8 flex flex-col gap-6 border border-zinc-100 hover:border-zinc-300 hover:shadow-md transition-all duration-300"
            >
              <Stars count={t.rating} />
              <p className="text-sm text-zinc-600 leading-relaxed flex-1">
                &ldquo;{t.text}&rdquo;
              </p>
              <div className="flex items-center gap-3 pt-4 border-t border-zinc-100">
                <div className="w-9 h-9 bg-black rounded-full flex items-center justify-center shrink-0">
                  <span className="text-white text-[10px] font-semibold tracking-wide">
                    {t.initials}
                  </span>
                </div>
                <div>
                  <p className="text-xs font-semibold text-black">{t.name}</p>
                  <p className="text-[10px] text-zinc-400">{t.location}</p>
                </div>
                <span className="ml-auto text-[9px] tracking-wide text-zinc-300 uppercase font-medium">
                  {t.product}
                </span>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-14 flex flex-wrap justify-center gap-10 sm:gap-16 py-8 border-t border-b border-zinc-200">
          {[
            ["100%", "Satisfacción Garantizada"],
            ["3", "Tamaños Disponibles"],
            ["Envío", "A Todo Sinaloa"],
            ["Hecho", "En México"],
          ].map(([num, label]) => (
            <div key={label} className="text-center">
              <p className="text-3xl font-extralight text-black tracking-tight">{num}</p>
              <p className="text-[10px] tracking-[0.3em] uppercase text-zinc-400 mt-1">{label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
