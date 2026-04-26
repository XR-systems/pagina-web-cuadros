"use client";

import { useState } from "react";

const faqs = [
  {
    q: "¿Cuánto tarda el envío?",
    a: "Despachamos en 3–5 días hábiles tras confirmar tu pedido. La mayoría de los clientes reciben su cuadro en 7–10 días hábiles. También disponemos de envío express — escríbenos por WhatsApp para más detalles.",
  },
  {
    q: "¿Qué tamaños están disponibles?",
    a: "Cada diseño viene en tres tamaños: Pequeño (30×40 cm), Mediano (50×70 cm) y Grande (80×120 cm). Todos los tamaños están disponibles para cada diseño de la colección. También aceptamos medidas personalizadas bajo pedido.",
  },
  {
    q: "¿Cómo se instala el panel?",
    a: "Cada pedido incluye el herraje de montaje y una guía de instalación paso a paso. Necesitarás un taladro, un nivel y unos 10 minutos. Los paneles usan dos taquetes y pueden colgarse en vertical o en horizontal.",
  },
  {
    q: "¿Puedo pedir un diseño personalizado?",
    a: "Por supuesto. Envíanos tu imagen, foto o idea por WhatsApp y te enviamos un mockup digital gratis en menos de 24 horas. Los pedidos personalizados tienen un tiempo de producción adicional de 5–7 días hábiles.",
  },
  {
    q: "¿El vidrio es seguro y resistente?",
    a: "Sí. Usamos vidrio templado de seguridad, 4 veces más resistente que el vidrio normal. Cada panel tiene los bordes pulidos y es resistente a rayones. La impresión está protegida contra UV para durar más de 75 años sin perder color.",
  },
  {
    q: "¿Qué pasa si mi pedido llega dañado?",
    a: "Garantizamos el 100% de satisfacción. Si tu panel llega dañado o con defecto, lo reponemos sin ningún costo. Contáctanos dentro de las 48 horas siguientes a la entrega con fotos y lo resolvemos de inmediato.",
  },
  {
    q: "¿Hacen envíos internacionales?",
    a: "Sí, enviamos a todo el mundo. Los costos y tiempos de envío varían según el destino. Escríbenos por WhatsApp con tu país y te damos una cotización exacta en pocas horas.",
  },
];

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  function toggle(i: number) {
    setOpenIndex(openIndex === i ? null : i);
  }

  return (
    <section id="faq" className="py-24 bg-white">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <p className="text-[10px] tracking-[0.5em] uppercase text-zinc-400 mb-4">
            ¿Tienes dudas?
          </p>
          <h2 className="text-4xl sm:text-5xl font-light text-black tracking-tight">
            Tenemos respuestas
          </h2>
        </div>

        <div className="divide-y divide-zinc-100">
          {faqs.map((faq, i) => (
            <div key={i}>
              <button
                onClick={() => toggle(i)}
                className="w-full flex items-center justify-between gap-4 py-6 text-left group"
              >
                <span
                  className={`text-sm font-medium tracking-tight transition-colors duration-200 ${
                    openIndex === i ? "text-black" : "text-zinc-700 group-hover:text-black"
                  }`}
                >
                  {faq.q}
                </span>
                <span
                  className={`shrink-0 transition-transform duration-300 ${
                    openIndex === i ? "rotate-45" : "rotate-0"
                  }`}
                >
                  <svg
                    className="w-4 h-4 text-zinc-400"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={1.5}
                      d="M12 4v16m8-8H4"
                    />
                  </svg>
                </span>
              </button>

              <div
                className={`overflow-hidden transition-all duration-300 ease-in-out ${
                  openIndex === i ? "max-h-48 pb-6" : "max-h-0"
                }`}
              >
                <p className="text-sm text-zinc-500 leading-relaxed">{faq.a}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
