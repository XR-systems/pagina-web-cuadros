const benefits = [
  {
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.2} className="w-8 h-8">
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 2l2.4 7.4H22l-6.2 4.5 2.4 7.4L12 17 5.8 21.3l2.4-7.4L2 9.4h7.6L12 2z" />
      </svg>
    ),
    title: "Acabado en Vidrio Premium",
    desc: "Vidrio cristal de calidad museística, diseñado para una profundidad, reflectividad y claridad que ningún lienzo puede igualar.",
  },
  {
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.2} className="w-8 h-8">
        <rect x="3" y="3" width="18" height="18" rx="2" />
        <circle cx="8.5" cy="8.5" r="1.5" />
        <path strokeLinecap="round" strokeLinejoin="round" d="M21 15l-5-5L5 21" />
      </svg>
    ),
    title: "Impresión Ultra HD",
    desc: "Impreso a 1440 DPI con tintas de archivo que resisten el paso del tiempo más de 75 años. Cada píxel es una declaración.",
  },
  {
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.2} className="w-8 h-8">
        <path strokeLinecap="round" strokeLinejoin="round" d="M4 5a1 1 0 011-1h14a1 1 0 011 1v2a1 1 0 01-.293.707L13 15.414V20a1 1 0 01-.553.894l-4 2A1 1 0 017 22v-6.586L4.293 7.707A1 1 0 014 7V5z" />
      </svg>
    ),
    title: "Estética Atemporal",
    desc: "Diseños seleccionados para complementar cualquier interior, desde el minimalismo escandinavo hasta el lujo contemporáneo.",
  },
  {
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.2} className="w-8 h-8">
        <path strokeLinecap="round" strokeLinejoin="round" d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
      </svg>
    ),
    title: "Instalación Sencilla",
    desc: "Llega listo para colgar con el hardware de montaje incluido. Dos taquetes, un taladro y 10 minutos es todo lo que necesitas.",
  },
];

export default function Benefits() {
  return (
    <section id="beneficios" className="py-24 bg-zinc-950">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <p className="text-[10px] tracking-[0.5em] uppercase text-zinc-600 mb-4">
            Por qué Glassart LM
          </p>
          <h2 className="text-4xl sm:text-5xl font-light text-white tracking-tight">
            Hecho para quienes{" "}
            <span className="font-semibold">exigen más</span>
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-px bg-zinc-800">
          {benefits.map((b, i) => (
            <div
              key={i}
              className="bg-zinc-950 p-8 flex flex-col gap-6 hover:bg-zinc-900 transition-colors duration-300 group"
            >
              <div className="text-zinc-600 group-hover:text-white transition-colors duration-300">
                {b.icon}
              </div>
              <div>
                <h3 className="text-sm font-semibold text-white tracking-tight mb-3">
                  {b.title}
                </h3>
                <p className="text-sm text-zinc-500 leading-relaxed group-hover:text-zinc-400 transition-colors duration-300">
                  {b.desc}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
