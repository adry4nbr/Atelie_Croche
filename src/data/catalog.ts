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

// TODO: trocar todo o conteúdo abaixo pelos dados reais da artesã.
/** Peça que levita no Hero */
export const FEATURED_ID = "caminho-de-mesa-rosa";

export const WHATSAPP_NUMBER = "5581999999999";

// TODO: a artesã vai enviar nome, medidas, linha e cores de cada peça.
// Tudo que está "A confirmar" é provisório.
export const catalog: readonly Piece[] = [
  {
    id: "jogo-americano-botoes",
    number: "01",
    eyebrow: "Para a sua mesa",
    title: "Jogo Americano Botões de Rosa",
    yarn: "Linha a confirmar",
    dimensions: "A confirmar",
    description: "A confirmar",
    colors: ["Branco", "Vermelho", "Verde", "Dourado"],
    image: {
      src: "/pecas/jogo-americano.webp",
      alt: "Jogo americano redondo de crochê com borda de botões vermelhos",
    },
  },
  {
    id: "toalhinha-rendada",
    number: "02",
    eyebrow: "Para decorar",
    title: "Toalhinha Rendada",
    yarn: "Linha a confirmar",
    dimensions: "A confirmar",
    description: "A confirmar",
    colors: ["Branco"],
    image: {
      src: "/pecas/toalhinha-rendada.webp",
      alt: "Toalhinha de crochê rendada em formato de flor",
    },
  },
  {
    id: "caminho-de-mesa-rosa",
    number: "03",
    eyebrow: "Para a sua mesa",
    title: "Caminho de Mesa com Rosa",
    yarn: "Linha a confirmar",
    dimensions: "A confirmar",
    description: "A confirmar",
    colors: ["Branco", "Rosé antigo", "Verde"],
    image: {
      src: "/pecas/caminho-de-mesa-rosa.webp",
      alt: "Caminho de mesa de crochê com rosas e folhas",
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
