// Layouts do site (nenhum: a página inicial é uma só).
export const LAYOUTS_HOME: { id: string; nome: string; descricao: string; imagem: string }[] = [];
export const LAYOUT_PADRAO = "";

/** O VISUAL PADRÃO deste site = o PRÓPRIO dele (visual "proprio", sem CSS extra), com o nome do SEGMENTO. Aparece em primeiro
 *  no /admin → Modelos e fontes; `ocultar` tira do catálogo deste site o que seria igual a ele. */
export const VISUAL_DO_SITE: { nome: string; descricao: string; imagem: string; cores: string[]; tema: "claro" | "escuro"; ocultar?: string[] } | null = {
  nome: "Padrão Pets", descricao: "O visual próprio deste site — fica assim até você escolher outro.",
  imagem: "/modelos/padrao.jpg", cores: ["#0f766e", "#f97316", "#0b2b26"], tema: "escuro", ocultar: [],
};
