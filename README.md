# alcir arte.crochê

Landing page mobile-first para o ateliê **alcir arte.crochê** (Camaragibe e Região Metropolitana do Recife – PE), com foco em apresentação editorial das peças feitas à mão e conversão direta pelo WhatsApp.

Construída com **Next.js 16 (App Router)**, **React 19**, **TypeScript**, **Tailwind CSS v4** e **Motion (`motion/react`)**.

---

## Como rodar o projeto

### Pré-requisitos
- Node.js 20+ e npm

### Comandos principais

```bash
# Instalar dependências
npm install

# Ambiente de desenvolvimento (Turbopack)
npm run dev

# Verificação de tipos (TypeScript)
npx tsc --noEmit

# Lint (ESLint)
npm run lint

# Build de produção e servidor local
npm run build
npm run start
```

### Variáveis de ambiente

| Variável | Obrigatória | Padrão | Descrição |
| --- | --- | --- | --- |
| `NEXT_PUBLIC_SITE_URL` | Não | `https://alcir-artecroche.vercel.app` | URL pública usada para `metadataBase`, `canonical`, `sitemap.xml`, `robots.txt` e JSON-LD. |

Exemplo de `.env.local`:

```env
NEXT_PUBLIC_SITE_URL=https://alcir-artecroche.vercel.app
```

---

## Como adicionar ou editar uma peça

Todo o catálogo fica centralizado em [`src/data/catalog.ts`](src/data/catalog.ts).

### 1. Prepare a imagem
- Salve o arquivo em **`public/pecas/`** no formato **WebP** (`.webp`), com **fundo transparente** e largura máxima de **1600 px**.
- O Next.js otimiza automaticamente para **AVIF** e **WebP** e aplica cache imutável (`max-age=31536000, immutable`) em `/pecas/*`.

### 2. Adicione o item no array `catalog`

Cada peça segue a interface `Piece`:

```ts
{
  id: "nome-da-peca",           // identificador único (slug)
  number: "04",                 // numeração editorial exibida no card e na gaveta
  eyebrow: "Para a sua mesa",   // micro-etiqueta acima do título
  title: "Nome da Peça",        // título exibido no card e na gaveta
  yarn: "Barbante 85% algodão", // descrição do fio utilizado
  dimensions: "40 × 40 cm",     // medidas aproximadas
  description: "Descrição curta sobre a trama e o acabamento.",
  colors: ["Cru", "Branco"],    // cores da foto (as finais são combinadas no WhatsApp)
  priceFrom: 120,               // opcional: preço inicial em R$ (só aparece na gaveta se definido)
  image: {
    src: "/pecas/nome-da-peca.webp",
    alt: "Descrição acessível da peça em português",
  },
}
```

### 3. Trocar a peça em destaque no Hero e ligar preço opcional
- **Peça do Hero:** altere a constante `FEATURED_ID` em [`src/data/catalog.ts`](src/data/catalog.ts) para o `id` da peça desejada.
- **Preço opcional:** adicione `priceFrom: 150` (número em reais) na peça. A gaveta formata automaticamente em `R$` via `formatPrice()`; se omitido, a linha de preço não é exibida.

---

## Estrutura de pastas e função dos arquivos

```text
public/
├── og-image.jpg                  # Imagem 1200×630 para Open Graph / Twitter Card
└── pecas/                        # Fotos das peças em WebP com fundo transparente

src/
├── app/
│   ├── globals.css               # Tokens (@theme inline), scroll-behavior e :focus-visible
│   ├── icon.svg                  # Favicon vetorial da marca
│   ├── layout.tsx                # Fontes (next/font), metadata SEO/OG e JSON-LD (Store)
│   ├── page.tsx                  # Composição da página, skip link, inert e dynamic do drawer
│   ├── robots.ts                 # Geração de /robots.txt
│   └── sitemap.ts                # Geração de /sitemap.xml
├── data/
│   └── catalog.ts                # Catálogo, FEATURED_ID, WHATSAPP_NUMBER e helpers
└── components/
    ├── motion/
    │   ├── config.ts             # Constantes de física (SPRING_CONFIG) e flutuação
    │   ├── MotionProvider.tsx    # LazyMotion (domMax) + MotionConfig reducedMotion="user"
    │   ├── StitchCard.tsx        # Card editorial com borda costurada, flutuação e botão único
    │   ├── ThreadKnot.tsx        # SVG animado do laço de linha (KNOT_PATH)
    │   ├── useFloat.ts           # Hook de flutuação contínua (pausa fora da tela)
    │   └── YarnPath.tsx          # Fio contínuo com agulha que acompanha a rolagem
    ├── sections/
    │   ├── Header.tsx            # Cabeçalho fixo com navegação desktop e menu mobile
    │   ├── Hero.tsx              # Dobra principal com peça pendurada em pêndulo interativo
    │   ├── Showcase.tsx          # Grade de peças (#pecas) usando StitchCard
    │   ├── CraftDetail.tsx       # Seção "O fazer à mão" (#fazer-a-mao) com pilares
    │   └── FinalCTA.tsx          # Chamada final (onde o fio termina) e componente Footer
    └── ui/
        ├── PieceDrawer.tsx       # Gaveta modal acessível (arraste para baixo, focus trap)
        └── WhatsAppFab.tsx       # Botão flutuante do WhatsApp após rolar a página
```

---

## Convenções do projeto

- **Tokens de design:** cores, tipografia e espaçamentos ficam em `@theme inline` no arquivo [`src/app/globals.css`](src/app/globals.css) — nunca use valores arbitrários com colchetes no Tailwind (ex.: evite `z-[4]`, use `z-4` ou tokens do tema).
- **Física e molas:** todas as constantes de mola, pêndulo e flutuação ficam centralizadas em [`src/components/motion/config.ts`](src/components/motion/config.ts) (`SPRING_CONFIG`).
- **Propriedades animadas:** o fio e os cards animam apenas **`transform`**, **`opacity`** e **`pathLength`** (composto na GPU, sem disparar reflow).
- **Camadas (`z-index`) e lado do fio:**
  - `z-3`: camada do fio (`YarnPath`).
  - `z-4`: textos, cards e botões que ficam na frente do fio.
  - Cada `<section>` declara o lado por onde o fio desce com `data-yarn="left"` ou `data-yarn="right"`.
- **Carregamento otimizado:**
  - `next/font/google` com `display: "swap"` apenas nos pesos usados (`Cormorant Garamond` 400/500 normal + itálico e `Plus Jakarta Sans` 400/500/600).
  - `preload` + `fetchPriority="high"` somente na imagem LCP do Hero; demais imagens carregam em *lazy*.
  - `PieceDrawer` é carregado sob demanda com `next/dynamic` (`ssr: false`) apenas quando o usuário abre uma peça.

---

## Como funciona o fio (`YarnPath`)

O [`YarnPath`](src/components/motion/YarnPath.tsx) desenha um `<svg>` absoluto sobre o `<main>` cujo traçado é calculado em pixels reais:

1. **Medição de layout (sem animações):** a função `layoutBox()` soma `offsetTop`/`offsetLeft` até o container em vez de depender apenas de `getBoundingClientRect()`, evitando que deslocamentos iniciais (`y` de entrada) façam o fio terminar fora do botão do `FinalCTA`.
2. **Re-medição segura:** um `ResizeObserver` no `<main>`, junto a `window.resize`, `document.fonts.ready` e eventos `load` de imagens, agenda a re-medição via `requestAnimationFrame` e só atualiza o estado se a geometria realmente mudar (sem loops).
3. **Acompanhamento no scroll:** o `scrollYProgress` passa por uma mola (`SPRING_CONFIG.thread`) e uma busca binária interpolada nas amostras (`SAMPLES = 500`) posiciona a ponta do fio e a agulha na altura de leitura até ancorar na lateral do botão final.

### Calibração em `src/components/motion/YarnPath.tsx`

| Constante | Padrão | Efeito |
| --- | --- | --- |
| `SWING` | `25` | Amplitude horizontal (px) das ondas nas laterais. |
| `HALF_WAVE` | `130` | Altura (px) de cada meia onda (menor = mais curvas). |
| `REACH` | `0.3` | Fração da altura da tela que o cruzamento invade cada seção. |
| `HOOK` | `150` | Altura (px) do gancho final que entra na lateral do botão. |

---

## Decisões de acessibilidade (WCAG 2.2 AA)

- **Gaveta (`PieceDrawer`):** `role="dialog"`, `aria-modal="true"`, `aria-labelledby` ligado ao `<h2>` da peça, *focus trap* completo (`Tab` / `Shift+Tab`), fechamento com `Escape` ou arraste, `inert` aplicado ao restante da página enquanto aberta e restauração automática do foco ao botão que abriu a gaveta.
- **Redução de movimento (`prefers-reduced-motion`):** controlada globalmente por `<MotionConfig reducedMotion="user">` e `useReducedMotion()`. Quando ativo, pêndulo, flutuação e surgidas são desativados e o fio (`YarnPath`) permanece **estático e totalmente visível** ao longo da página.
- **Navegação e semântica:** skip link `"Pular para o conteúdo"`, landmarks de nível superior (`<header>`, `<nav aria-label="Principal">`, `<main>`, `<footer>` fora do `<main>`), `h1` único no Hero, `h2` por seção, `h3` nos cards e `StitchCard` operável por teclado com um único botão acessível (sem controles aninhados).
- **Contraste e toque:** `:focus-visible` global na cor `--color-accent-dark` (`#8F4D57`), botões de ação com contraste AA (`6,24:1` com branco) e áreas de toque mínimas de `44×44 px` (`size-11` / `min-h-11`).

---

## Contatos e publicação

- **WhatsApp:** número e gerador de links (`WHATSAPP_NUMBER` e `buildWhatsAppUrl`) ficam em [`src/data/catalog.ts`](src/data/catalog.ts). Todos os links externos usam `target="_blank"` e `rel="noopener noreferrer"`.
- **Instagram e dados estruturados:** configurados no JSON-LD (`Store`) em [`src/app/layout.tsx`](src/app/layout.tsx) (`https://www.instagram.com/alcir.artecroche`, atendimento em Camaragibe e Região Metropolitana do Recife – PE).
- **Publicação na Vercel:** conecte o repositório na Vercel; cada push na branch `main` dispara `npm run build` automaticamente e publica em `https://alcir-artecroche.vercel.app` (se usar domínio próprio no futuro, basta definir `NEXT_PUBLIC_SITE_URL` em *Settings → Environment Variables*).

---

## Licença

Distribuído sob a licença **Creative Commons Atribuição-NãoComercial-CompartilhaIgual 4.0 Internacional (CC BY-NC-SA 4.0)**. Consulte o arquivo [`LICENSE`](LICENSE) para mais detalhes.
