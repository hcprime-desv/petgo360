// LAYOUTS do site PetGo360 = os 9 do kit vitrine (Portal 181 — padrão de todos os sites, dono 03/12/2026) + 3 PRÓPRIOS do PetGo
// (dono, 16/12/2026: "9 do kit + 3 do PetGo" — App em destaque, Serviços e Comunidade, com o topo de sempre). Clássico = a página
// inicial de sempre do PetGo (components/home/LayoutsPetgo.tsx → HomeClassico). Escolha no /admin → Modelos e fontes.
import { LAYOUTS_VITRINE } from "@/lib/vitrine/vitrine";

/** Layouts PRÓPRIOS do PetGo (página inicial em components/home/LayoutsPetgo.tsx; moldura = o topo de sempre). */
export const LAYOUTS_PETGO = [
  { id: "app", nome: "App em destaque", imagem: "/modelos/layouts/app.jpg", descricao: "O celular com o app em destaque, os botões das lojas no topo e os recursos em cartões." },
  { id: "servicos", nome: "Serviços", imagem: "/modelos/layouts/servicos.jpg", descricao: "Os módulos e preços logo no começo, com grátis × assinante lado a lado e os serviços dos parceiros." },
  { id: "comunidade", nome: "Comunidade", imagem: "/modelos/layouts/comunidade.jpg", descricao: "Pets perdidos e encontrados, Pet Denúncia, Guia Pet e comunidade em destaque — o lado solidário do PetGo." },
] as const;
export type IdLayoutPetgo = (typeof LAYOUTS_PETGO)[number]["id"];
export const ehLayoutPetgo = (v: unknown): v is IdLayoutPetgo => LAYOUTS_PETGO.some((l) => l.id === v);

export const LAYOUTS_HOME: { id: string; nome: string; descricao: string; imagem: string }[] = [
  ...LAYOUTS_VITRINE.map((l) => (l.id === "classico"
    ? { ...l, descricao: "O de sempre do PetGo: banner com os botões, como funciona, módulos, veterinários, denúncia e baixar o app." } : l)),
  ...LAYOUTS_PETGO,
];
export const LAYOUT_PADRAO = "classico";

/** O VISUAL PADRÃO deste site = o PRÓPRIO dele (visual "proprio", sem CSS extra), com o nome do SEGMENTO. Aparece em primeiro
 *  no /admin → Modelos e fontes; `ocultar` tira do catálogo deste site o que seria igual a ele. */
export const VISUAL_DO_SITE: { nome: string; descricao: string; imagem: string; cores: string[]; tema: "claro" | "escuro"; ocultar?: string[] } | null = {
  nome: "Padrão Pets", descricao: "O visual próprio deste site — fica assim até você escolher outro.",
  imagem: "/modelos/padrao.jpg", cores: ["#0f766e", "#f97316", "#0b2b26"], tema: "escuro", ocultar: [],
};
