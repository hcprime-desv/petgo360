// LAYOUTS DO SITE do PetGo360 (dono, 01/12/2026): escolhidos no /admin → Modelos e fontes (campo `layout_home` da Configuração do
// site), SEM build, e valem em TODAS as páginas públicas (menos /admin). Moldura = components/MolduraSite.tsx (Clássico, App em
// destaque, Serviços e Comunidade usam o topo de sempre; Menu lateral, Tela dividida e Mosaico têm a navegação própria). Página
// inicial = components/home/LayoutsPetgo.tsx (blocos em components/home/Blocos.tsx; estilos em app/modelos.css).
// Prévia: ?layout=<id> (fica guardada na aba). Imagens: public/modelos/layouts/<id>.jpg.

export const LAYOUTS_HOME = [
  { id: "classico", nome: "Clássico", imagem: "/modelos/layouts/classico.jpg", descricao: "O de hoje: banner com os botões, como funciona, módulos, veterinários, denúncia e baixar o app." },
  { id: "app", nome: "App em destaque", imagem: "/modelos/layouts/app.jpg", descricao: "O celular com o app em destaque, os botões das lojas no topo e os recursos em cartões." },
  { id: "servicos", nome: "Serviços", imagem: "/modelos/layouts/servicos.jpg", descricao: "Os módulos e preços logo no começo, com grátis × assinante lado a lado e os serviços dos parceiros." },
  { id: "comunidade", nome: "Comunidade", imagem: "/modelos/layouts/comunidade.jpg", descricao: "Pets perdidos e encontrados, Pet Denúncia, Guia Pet e comunidade em destaque — o lado solidário do PetGo." },
  { id: "lateral", nome: "Menu lateral", imagem: "/modelos/layouts/lateral.jpg", descricao: "Cara de aplicativo: menu fixo à esquerda e, ao lado, o app, os atalhos e os módulos." },
  { id: "dividida", nome: "Tela dividida", imagem: "/modelos/layouts/dividida.jpg", descricao: "Metade da tela fixa com o celular e a chamada para baixar; na outra metade, o menu e o conteúdo." },
  { id: "mosaico", nome: "Mosaico", imagem: "/modelos/layouts/mosaico.jpg", descricao: "Sem banner: blocos de tamanhos diferentes (baixar, QR Code, vacinas, perdidos, denúncia, guia, loja)." },
] as const;

export type IdLayout = (typeof LAYOUTS_HOME)[number]["id"];
export const LAYOUT_PADRAO: IdLayout = "classico";
export const layoutDe = (v: unknown): IdLayout => (LAYOUTS_HOME.some((m) => m.id === v) ? (v as IdLayout) : LAYOUT_PADRAO);
/** Layouts que trazem a navegação própria (sem o topo de sempre). */
export const COM_MOLDURA: IdLayout[] = ["lateral", "dividida", "mosaico"];

/** O VISUAL PADRÃO deste site = o PRÓPRIO dele (visual "proprio", sem CSS extra), com o nome do SEGMENTO. Aparece em primeiro
 *  no /admin → Modelos e fontes; `ocultar` tira do catálogo deste site o que seria igual a ele. */
export const VISUAL_DO_SITE: { nome: string; descricao: string; imagem: string; cores: string[]; tema: "claro" | "escuro"; ocultar?: string[] } | null = {
  nome: "Padrão Pets", descricao: "O visual próprio deste site — fica assim até você escolher outro.",
  imagem: "/modelos/padrao.jpg", cores: ["#0f766e", "#f97316", "#0b2b26"], tema: "escuro", ocultar: [],
};
