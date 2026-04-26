"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import { products, Product } from "@/src/data/products";
import { waUrl } from "@/src/lib/constants";

export default function ProductGrid() {
  const [modalProduct, setModalProduct] = useState<Product | null>(null);
  const [modalSize, setModalSize] = useState("");

  const filtered = products;

  function openModal(product: Product) {
    setModalProduct(product);
    setModalSize(product.sizes[0].label);
  }

  function closeModal() {
    setModalProduct(null);
    setModalSize("");
  }

  useEffect(() => {
    if (modalProduct) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [modalProduct]);

  const modalSizeData = modalProduct?.sizes.find((s) => s.label === modalSize);

  return (
    <section id="productos" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <p className="text-[10px] tracking-[0.5em] uppercase text-zinc-400 mb-4">
            Seleccionado para ti
          </p>
          <h2 className="text-4xl sm:text-5xl font-light text-black tracking-tight">
            Nuestra Colección
          </h2>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
          {filtered.map((product) => (
            <ProductCard key={product.id} product={product} onOpen={openModal} />
          ))}
        </div>
      </div>

      {/* Modal */}
      {modalProduct && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-8 bg-black/75 backdrop-blur-sm"
          onClick={closeModal}
        >
          <div
            className="bg-white w-full max-w-3xl max-h-[92vh] overflow-y-auto shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="grid md:grid-cols-2">
              {/* Art panel preview */}
              <div className="relative overflow-hidden aspect-[3/4] md:aspect-auto md:min-h-[520px] group cursor-zoom-in">
                <Image
                  src={modalProduct.image}
                  alt={modalProduct.name}
                  fill
                  sizes="(max-width: 768px) 100vw, 50vw"
                  className="object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/20 via-transparent to-transparent pointer-events-none" />
                <span className="absolute top-4 left-4 bg-white/90 backdrop-blur-sm text-black text-[9px] tracking-[0.35em] uppercase px-3 py-1.5 font-semibold">
                  {modalProduct.category}
                </span>
                <span className="absolute bottom-4 right-4 text-white/60 text-[9px] tracking-widest uppercase">
                  Pasa el cursor para ampliar
                </span>
              </div>

              {/* Details */}
              <div className="p-8 flex flex-col">
                {/* Close */}
                <button
                  onClick={closeModal}
                  className="self-end text-zinc-300 hover:text-black transition-colors mb-5"
                  aria-label="Cerrar"
                >
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M6 18L18 6M6 6l12 12" />
                  </svg>
                </button>

                <div className="flex-1 flex flex-col justify-between">
                  <div>
                    <p className="text-[10px] tracking-[0.4em] uppercase text-zinc-400 mb-2">
                      Panel de Vidrio
                    </p>
                    <h3 className="text-2xl font-semibold text-black tracking-tight mb-4">
                      {modalProduct.name}
                    </h3>
                    <p className="text-sm text-zinc-500 leading-relaxed mb-8">
                      {modalProduct.description}
                    </p>

                    {/* Size selector */}
                    <div className="mb-8">
                      <p className="text-[10px] tracking-[0.35em] uppercase text-zinc-400 mb-3">
                        Seleccionar Tamaño
                      </p>
                      <div className="flex gap-2">
                        {modalProduct.sizes.map((s) => (
                          <button
                            key={s.label}
                            onClick={() => setModalSize(s.label)}
                            className={`flex-1 py-3.5 text-xs font-medium tracking-wide border transition-all duration-150 ${
                              modalSize === s.label
                                ? "bg-black text-white border-black"
                                : "bg-white text-black border-zinc-200 hover:border-zinc-600"
                            }`}
                          >
                            <div className="font-semibold">{s.label}</div>
                            <div
                              className={`text-[9px] mt-0.5 ${
                                modalSize === s.label ? "text-zinc-300" : "text-zinc-400"
                              }`}
                            >
                              {s.dimensions}
                            </div>
                          </button>
                        ))}
                      </div>
                    </div>

                    {/* Price */}
                    <div className="mb-8 pb-8 border-b border-zinc-100">
                      <span className="text-4xl font-extralight text-black">
                        ${modalSizeData?.price}
                      </span>
                      <span className="text-sm text-zinc-400 ml-2">MXN</span>
                    </div>

                    {/* Features */}
                    <ul className="space-y-2 mb-8">
                      {["Vidrio templado premium", "Tintas de larga duración", "Listo para colgar"].map(
                        (f) => (
                          <li key={f} className="flex items-center gap-2.5 text-xs text-zinc-500">
                            <span className="w-1 h-1 rounded-full bg-zinc-400 shrink-0" />
                            {f}
                          </li>
                        )
                      )}
                    </ul>
                  </div>

                  <a
                    href={waUrl(
                      `Hola, me interesa: ${modalProduct.name}, Tamaño: ${modalSize} – ${modalSizeData?.dimensions} ($${modalSizeData?.price})`
                    )}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-center gap-2.5 bg-black text-white py-4 text-[11px] font-semibold tracking-[0.3em] uppercase hover:bg-zinc-800 transition-colors duration-200"
                  >
                    <WhatsAppSVG />
                    Ordenar por WhatsApp
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}

function ProductCard({
  product,
  onOpen,
}: {
  product: Product;
  onOpen: (p: Product) => void;
}) {
  const [selectedSize, setSelectedSize] = useState(product.sizes[0].label);
  const sizeData = product.sizes.find((s) => s.label === selectedSize)!;

  return (
    <div className="group flex flex-col border border-zinc-100 hover:border-zinc-300 hover:shadow-lg transition-all duration-300">
      {/* Art panel */}
      <div
        className="relative overflow-hidden aspect-[4/5] cursor-pointer"
        onClick={() => onOpen(product)}
      >
        <Image
          src={product.image}
          alt={product.name}
          fill
          sizes="(max-width: 640px) 100vw, 33vw"
          className="object-cover group-hover:scale-105 transition-transform duration-500"
        />
        <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-colors duration-300" />
        <span className="absolute top-3 left-3 bg-white/90 backdrop-blur-sm text-black text-[8px] tracking-[0.3em] uppercase px-2.5 py-1 font-semibold">
          {product.category}
        </span>
        <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
          <span className="bg-white text-black text-[9px] tracking-[0.3em] uppercase px-5 py-2.5 font-semibold shadow-xl">
            Ver Detalles
          </span>
        </div>
      </div>

      {/* Card info */}
      <div className="p-4 flex flex-col gap-3">
        <div className="flex items-start justify-between gap-2">
          <h3 className="text-sm font-semibold text-black tracking-tight leading-tight">
            {product.name}
          </h3>
          <span className="text-sm font-light text-black shrink-0">${sizeData.price}</span>
        </div>

        {/* Size selector */}
        <div className="flex gap-1.5">
          {product.sizes.map((s) => (
            <button
              key={s.label}
              onClick={() => setSelectedSize(s.label)}
              title={s.dimensions}
              className={`flex-1 py-1.5 text-[9px] tracking-widest font-semibold border transition-colors duration-150 ${
                selectedSize === s.label
                  ? "bg-black text-white border-black"
                  : "text-zinc-400 border-zinc-200 hover:border-zinc-500 hover:text-zinc-700"
              }`}
            >
              {s.label}
            </button>
          ))}
        </div>

        {/* CTA */}
        <a
          href={waUrl(
            `Hola, me interesa: ${product.name}, Tamaño: ${selectedSize} – ${sizeData.dimensions} ($${sizeData.price})`
          )}
          target="_blank"
          rel="noopener noreferrer"
          onClick={(e) => e.stopPropagation()}
          className="flex items-center justify-center gap-2 bg-black text-white py-3 text-[9px] font-semibold tracking-[0.25em] uppercase hover:bg-zinc-800 transition-colors duration-200"
        >
          <WhatsAppSVG />
          Ordenar
        </a>
      </div>
    </div>
  );
}

function WhatsAppSVG() {
  return (
    <svg className="w-3 h-3 shrink-0" viewBox="0 0 24 24" fill="currentColor">
      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
    </svg>
  );
}
