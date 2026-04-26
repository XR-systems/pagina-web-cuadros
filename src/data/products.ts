export interface Product {
  id: number;
  name: string;
  price: number;
  description: string;
  image: string;
  gradient: string;
  category: string;
  sizes: { label: string; dimensions: string; price: number }[];
}

export const products: Product[] = [
  {
    id: 1,
    name: "Luxury Life",
    price: 89,
    description:
      "Lingotes de oro, billetes y un reloj de lujo capturados en una composición que celebra el éxito. Para quien quiere recordar cada día lo que está construyendo.",
    image: "/images/products/luxury-life.jpg",
    gradient: "from-amber-400 via-yellow-300 to-orange-400",
    category: "Motivacional",
    sizes: [
      { label: "S", dimensions: "30×40 cm", price: 89 },
      { label: "M", dimensions: "50×70 cm", price: 139 },
      { label: "L", dimensions: "80×120 cm", price: 219 },
    ],
  },
  {
    id: 2,
    name: "Neon City",
    price: 99,
    description:
      "Rastros de luz sobre una ciudad nocturna vista desde las alturas. Energía urbana y velocidad congeladas en vidrio premium de alta definición.",
    image: "/images/products/neon-city.jpg",
    gradient: "from-purple-900 via-pink-600 to-blue-400",
    category: "Urbano",
    sizes: [
      { label: "S", dimensions: "30×40 cm", price: 99 },
      { label: "M", dimensions: "50×70 cm", price: 149 },
      { label: "L", dimensions: "80×120 cm", price: 229 },
    ],
  },
  {
    id: 3,
    name: "Mandala Dream",
    price: 109,
    description:
      "Mandala fractal en tonos aguamarina, púrpura y dorado sobre un fondo cósmico. Geometría sagrada que transforma cualquier espacio en un santuario.",
    image: "/images/products/mandala.jpg",
    gradient: "from-teal-400 via-purple-600 to-yellow-400",
    category: "Abstracto",
    sizes: [
      { label: "S", dimensions: "30×40 cm", price: 109 },
      { label: "M", dimensions: "50×70 cm", price: 169 },
      { label: "L", dimensions: "80×120 cm", price: 249 },
    ],
  },
];
