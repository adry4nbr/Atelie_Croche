export interface Piece {
  id: string;
  /** Numeração editorial exibida no card */
  number: string;
  /** Micro-etiqueta acima do título */
  eyebrow: string;
  title: string;
  yarn: string;
  dimensions: string;
  description: string;
  /** Cores da foto; as finais são combinadas pelo WhatsApp */
  colors: readonly string[];
  /** Preço inicial em reais. Opcional: só aparece na gaveta quando existir */
  priceFrom?: number;
  image: { src: string; alt: string };
}

/** Peça que levita no Hero */
export const FEATURED_ID = "trilho-mega-rosa";

/** Formato internacional, só números: 55 (Brasil) + DDD + número */
export const WHATSAPP_NUMBER = "558188571148";

export const catalog: readonly Piece[] = [
  {
    id: "jogo-de-sousplat-tulipas",
    number: "01",
    eyebrow: "Para a sua mesa",
    title: "Jogo de Sousplat Tulipas",
    yarn: "Barbante 85% algodão nº 6 e linha Encanto",
    dimensions: "40 × 40 cm",
    description:
      "Sousplat redondo com borda de tulipas em relevo, em vermelho e verde.",
    colors: ["Cru", "Vermelho maravilha", "Verde bandeira"],
    image: {
      src: "/pecas/jogo-americano.webp",
      alt: "Sousplat redondo de crochê com borda de tulipas vermelhas",
    },
  },
  {
    id: "centro-de-mesa",
    number: "02",
    eyebrow: "Para decorar",
    title: "Centro de Mesa",
    yarn: "Barbante 85% algodão",
    dimensions: "75 × 75 cm",
    description: "Centro de mesa rendado em formato de flor, todo em branco.",
    colors: ["Branco"],
    image: {
      src: "/pecas/toalhinha-rendada.webp",
      alt: "Centro de mesa de crochê rendado em formato de flor",
    },
  },
  {
    id: "trilho-mega-rosa",
    number: "03",
    eyebrow: "Para a sua mesa",
    title: "Trilho Mega Rosa",
    yarn: "Barbante 85% algodão nº 6 e fio mesclado 100% algodão",
    dimensions: "135 × 42 cm",
    description: "Trilho de mesa com rosas e folhas em relevo nas pontas.",
    colors: ["Cru", "Castanho", "Verde mesclado"],
    image: {
      src: "/pecas/caminho-de-mesa-rosa.webp",
      alt: "Trilho de mesa de crochê com rosas e folhas",
    },
  },
];

export function formatPrice(value: number): string {
  return new Intl.NumberFormat("pt-BR", {
    style: "currency",
    currency: "BRL",
  }).format(value);
}

export function buildWhatsAppUrl(piece?: Piece): string {
  const message = piece
    ? `Olá! Vi a peça "${piece.title}" no site e quero uma assim.`
    : "Olá! Vi o site e quero encomendar uma peça.";
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}
