export interface Piece {
  id: string;
  /** Numeração editorial exibida no card */
  number: string;
  /** Micro-etiqueta acima do título */
  eyebrow: string;
  title: string;
  yarn: string;
  leadTime: string;
  dimensions: string;
  description: string;
  colors: readonly string[];
  image: { src: string; alt: string };
}

// TODO: trocar todo o conteúdo abaixo pelos dados reais da artesã.
export const WHATSAPP_NUMBER = "5581999999999";

export const catalog: readonly Piece[] = [
  {
    id: "bolsa-mare",
    number: "01",
    eyebrow: "Para levar com você",
    title: "Bolsa Maré",
    yarn: "Fio Náutico Premium",
    leadTime: "Sob encomenda • 5 dias úteis",
    dimensions: "32 × 28 cm, alça de 55 cm",
    description:
      "Trama fechada e estruturada, que mantém a forma no uso diário.",
    colors: ["Areia", "Rosé", "Carvão"],
    image: {
      src: "/pecas/bolsa-mare.jpg",
      alt: "Bolsa de crochê Maré em fio náutico",
    },
  },
  {
    id: "top-brisa",
    number: "02",
    eyebrow: "Para vestir leve",
    title: "Top Brisa",
    yarn: "Algodão Mercerizado",
    leadTime: "Sob encomenda • 7 dias úteis",
    dimensions: "Feito sob medida (P ao GG)",
    description: "Pontos abertos e toque macio, ajustados às suas medidas.",
    colors: ["Cru", "Terracota", "Malva"],
    image: {
      src: "/pecas/top-brisa.jpg",
      alt: "Top de crochê Brisa em algodão",
    },
  },
  {
    id: "manta-ninho",
    number: "03",
    eyebrow: "Para a sua casa",
    title: "Manta Ninho",
    yarn: "Algodão Encorpado",
    leadTime: "Sob encomenda • 15 dias úteis",
    dimensions: "130 × 170 cm",
    description: "Relevos amplos que dão peso e textura ao sofá ou à cama.",
    colors: ["Off-white", "Blush", "Caramelo"],
    image: {
      src: "/pecas/manta-ninho.jpg",
      alt: "Manta de crochê Ninho com pontos em relevo",
    },
  },
  {
    id: "bucket-sol",
    number: "04",
    eyebrow: "Para dias de sol",
    title: "Bucket Sol",
    yarn: "Fio de Algodão",
    leadTime: "Sob encomenda • 4 dias úteis",
    dimensions: "Circunferência de 56 a 58 cm",
    description: "Aba macia e copa firme, com acabamento em ponto baixo.",
    colors: ["Cru", "Rosé", "Oliva"],
    image: { src: "/pecas/bucket-sol.jpg", alt: "Chapéu bucket de crochê Sol" },
  },
];

export function buildWhatsAppUrl(piece?: Piece): string {
  const message = piece
    ? `Olá! Vi a peça "${piece.title}" no site e quero uma assim.`
    : "Olá! Vi o site e quero encomendar uma peça.";
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}
