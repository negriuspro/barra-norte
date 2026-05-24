export type Tag = "vg" | "gf";

export type Category = "tapas" | "principales" | "postres" | "vinos";

export interface WineDetails {
  bottle: string;
  glass: string;
  origin: string;
  type: string;
}

export interface MenuItem {
  id: number;
  name: string;
  description: string;
  price: string;
  tags: Tag[];
  category: Category;
  wine?: WineDetails;
}

export const menuItems: MenuItem[] = [
  // ── TAPAS ──────────────────────────────────────────────────────────
  {
    id: 1,
    name: "Patatas Bravas al Estilo de la Casa",
    description:
      "Patatas crujientes con salsa brava picante y alioli de ajo negro de Las Pedroñeras",
    price: "6.50€",
    tags: ["vg", "gf"],
    category: "tapas",
  },
  {
    id: 2,
    name: "Croquetas de Jamón Ibérico",
    description:
      "Cremosas croquetas de bechamel con jamón ibérico de bellota Joselito. 6 uds.",
    price: "8.00€",
    tags: [],
    category: "tapas",
  },
  {
    id: 3,
    name: "Pulpo a la Gallega",
    description:
      "Pulpo cocido al punto con pimentón de La Vera, aceite virgen extra y patata cachelo",
    price: "14.00€",
    tags: ["gf"],
    category: "tapas",
  },
  {
    id: 4,
    name: "Pan con Tomate y Anchoas del Cantábrico",
    description:
      "Pan de masa madre con tomate rallado de temporada y anchoas 00 en aceite de oliva virgen",
    price: "9.50€",
    tags: [],
    category: "tapas",
  },
  {
    id: 5,
    name: "Huevos Rotos con Trufa Negra",
    description:
      "Huevos de corral con patatas fritas en aceite de oliva y láminas de trufa negra de temporada",
    price: "12.00€",
    tags: ["gf", "vg"],
    category: "tapas",
  },
  {
    id: 6,
    name: "Boquerones en Vinagre",
    description:
      "Boquerones marinados en vinagre de Jerez con aceite virgen extra, ajo laminado y perejil fresco",
    price: "7.50€",
    tags: ["gf"],
    category: "tapas",
  },

  // ── PRINCIPALES ────────────────────────────────────────────────────
  {
    id: 7,
    name: "Secreto Ibérico con Patatas Panadera",
    description:
      "Corte ibérico de bellota a la brasa con patatas confitadas en aceite de oliva y romero",
    price: "18.00€",
    tags: ["gf"],
    category: "principales",
  },
  {
    id: 8,
    name: "Merluza a la Vasca",
    description:
      "Merluza del Cantábrico en salsa verde con almejas de Carril y espárragos blancos de Navarra",
    price: "22.00€",
    tags: ["gf"],
    category: "principales",
  },
  {
    id: 9,
    name: "Risotto de Setas Silvestres",
    description:
      "Arroz cremoso con mezcla de boletus, trompetas y setas de temporada con parmesano añejo 24 meses",
    price: "16.00€",
    tags: ["vg", "gf"],
    category: "principales",
  },
  {
    id: 10,
    name: "Carrilleras de Ternera Estofadas",
    description:
      "Carrilleras confitadas 12 horas en vino tinto Mencía con puré de apionabo y cebolletas glaseadas",
    price: "19.00€",
    tags: ["gf"],
    category: "principales",
  },

  // ── POSTRES ────────────────────────────────────────────────────────
  {
    id: 11,
    name: "Tarta de Queso al Horno",
    description:
      "Estilo Basque Cheesecake con interior cremoso y mermelada casera de frutos rojos del norte",
    price: "7.00€",
    tags: ["vg"],
    category: "postres",
  },
  {
    id: 12,
    name: "Coulant de Chocolate 70%",
    description:
      "Coulant de chocolate negro Valrhona con corazón fundente y helado artesanal de vainilla de Madagascar",
    price: "8.00€",
    tags: ["vg"],
    category: "postres",
  },
  {
    id: 13,
    name: "Crema Catalana de Naranja y Cardamomo",
    description:
      "Crema suave con azúcar caramelizado al soplete, ralladura de naranja fresca y cardamomo verde molido",
    price: "6.50€",
    tags: ["vg", "gf"],
    category: "postres",
  },

  // ── VINOS ──────────────────────────────────────────────────────────
  {
    id: 14,
    name: "Txakoli Ameztoi Rubentis",
    description:
      "Rosado espumoso y vibrante. Fresa silvestre, cítricos, flor blanca y un final de sal marina atlántica.",
    price: "7€/copa",
    tags: [],
    category: "vinos",
    wine: {
      bottle: "28€",
      glass: "7€",
      origin: "Getaria, País Vasco",
      type: "Rosado Natural",
    },
  },
  {
    id: 15,
    name: "Garnacha Particular",
    description:
      "Tinto joven con carácter. Frutas rojas frescas, especias cálidas y fondo mineral de suelo pedregoso.",
    price: "8€/copa",
    tags: [],
    category: "vinos",
    wine: {
      bottle: "32€",
      glass: "8€",
      origin: "Cariñena, Aragón",
      type: "Tinto Natural",
    },
  },
  {
    id: 16,
    name: "Manzanilla La Gitana",
    description:
      "Fino oxidativo con alma atlántica. Almendras, hierbas aromáticas, sal marina y una frescura única.",
    price: "6€/copa",
    tags: [],
    category: "vinos",
    wine: {
      bottle: "25€",
      glass: "6€",
      origin: "Sanlúcar de Barrameda",
      type: "Manzanilla",
    },
  },
  {
    id: 17,
    name: "Mencía Raúl Pérez 'Ultreia'",
    description:
      "Tinto elegante y mineral de pizarra del Bierzo. Cereza negra, regaliz, tierra húmeda y gran frescura.",
    price: "11€/copa",
    tags: [],
    category: "vinos",
    wine: {
      bottle: "45€",
      glass: "11€",
      origin: "Bierzo, Castilla y León",
      type: "Tinto Natural",
    },
  },
  {
    id: 18,
    name: "Godello As Sortes",
    description:
      "Blanco complejo y untuoso de Galicia. Melocotón blanco, azahar, piedra mojada y final persistente mineral.",
    price: "9€/copa",
    tags: [],
    category: "vinos",
    wine: {
      bottle: "38€",
      glass: "9€",
      origin: "Valdeorras, Galicia",
      type: "Blanco Natural",
    },
  },
  {
    id: 19,
    name: "Monastrell Tardío",
    description:
      "Dulce natural de Jumilla con crianza. Chocolate negro, higos secos, café tostado y una textura sedosa.",
    price: "9€/copa",
    tags: [],
    category: "vinos",
    wine: {
      bottle: "35€",
      glass: "9€",
      origin: "Jumilla, Murcia",
      type: "Dulce Natural",
    },
  },
];

export const categoryLabels: Record<Category, string> = {
  tapas: "Tapas",
  principales: "Principales",
  postres: "Postres",
  vinos: "Vinos Naturales",
};
