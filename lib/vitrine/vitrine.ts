// CÓPIA gerada por scripts/copiar-vitrine-site.py — NÃO edite aqui: altere em packages/layout/src/sites/vitrine e copie de novo.
// VITRINE DOS SITES — os 9 LAYOUTS do Portal 181, a CONFIGURAÇÃO DO SITE em abas e as PÁGINAS (cabeçalho em PT · EN · ES com
// fundo, campanhas com período) como PADRÃO de todo site, atual e futuro (dono, 03/12/2026: "isso tem que ser default para
// todos os sites, lógico cada um com as informações de seus produtos").
// FONTE ÚNICA: packages/layout/src/sites/vitrine → copiada para cada site por `python scripts/copiar-vitrine-site.py <site>`
// (NÃO editar no site). O site entrega SÓ o adaptador: lib/vitrineSite.tsx (o CONTEÚDO dos layouts) e lib/admin/configSite.ts
// (onde guarda a configuração e quais campos/páginas tem). TS puro (servidor, navegador e /admin).
import { fundoAjuste, fundoCss, fundoEscuro, fundoLiso, type Fundo } from "@/lib/admin/tipos";

export type Idioma = "pt" | "en" | "es";
export const IDIOMAS_VITRINE: { id: Idioma; nome: string }[] = [
  { id: "pt", nome: "Português" }, { id: "en", nome: "English" }, { id: "es", nome: "Español" },
];

// ── LAYOUTS ────────────────────────────────────────────────────────────────────────────────────────────────────────────
export type IdLayout = "classico" | "institucional" | "impacto" | "lateral" | "dividida" | "mosaico" | "jornal" | "guiada" | "compacto";
export const LAYOUTS_VITRINE: { id: IdLayout; nome: string; descricao: string; imagem: string }[] = [
  { id: "classico", nome: "Clássico", descricao: "O de sempre do site: banner grande com os botões, destaques e as seções cadastradas.", imagem: "/modelos/layouts/classico.jpg" },
  { id: "institucional", nome: "Institucional", descricao: "Cara de órgão/empresa: faixa oficial, acesso rápido ao lado do banner, serviços em grade, sobre e canais.", imagem: "/modelos/layouts/institucional.jpg" },
  { id: "impacto", nome: "Impacto", descricao: "Banner de tela cheia com a mensagem e os números, e os destaques com foto em faixas.", imagem: "/modelos/layouts/impacto.jpg" },
  { id: "lateral", nome: "Menu lateral", descricao: "Cara de aplicativo: menu fixo à esquerda em todas as páginas e a página inicial em cartões.", imagem: "/modelos/layouts/lateral.jpg" },
  { id: "dividida", nome: "Tela dividida", descricao: "A chamada fica fixa à esquerda e o conteúdo rola à direita.", imagem: "/modelos/layouts/dividida.jpg" },
  { id: "mosaico", nome: "Mosaico", descricao: "Blocos de tamanhos diferentes (bento), com o topo em uma linha.", imagem: "/modelos/layouts/mosaico.jpg" },
  { id: "jornal", nome: "Jornal", descricao: "Manchete, colunas de notícias e coluna lateral, com cabeçalho de jornal.", imagem: "/modelos/layouts/jornal.jpg" },
  { id: "guiada", nome: "Guiada", descricao: "A pessoa acha o que precisa logo na primeira tela: busca, passo a passo e os grupos de serviços.", imagem: "/modelos/layouts/guiada.jpg" },
  { id: "compacto", nome: "Compacto", descricao: "Direto, pensado para o celular: botões grandes e a lista de atalhos.", imagem: "/modelos/layouts/compacto.jpg" },
];
/** Layouts com MOLDURA própria (a navegação deles vale em todas as páginas públicas). */
export const COM_MOLDURA: IdLayout[] = ["lateral", "dividida", "mosaico", "jornal"];
export const layoutVitrine = (v: unknown): IdLayout => (LAYOUTS_VITRINE.some((l) => l.id === v) ? (v as IdLayout) : "classico");
export const CHAVE_PREVIA_LAYOUT = "previa-layout";

// ── CABEÇALHO DAS PÁGINAS (fixas e dinâmicas) e TOPO DA PÁGINA INICIAL ──────────────────────────────────────────────────
export type TextosCabecalho = { chamada?: string; titulo?: string; resumo?: string };
export type PaginaFixa = { pt?: TextosCabecalho; en?: TextosCabecalho; es?: TextosCabecalho; fundo?: Fundo };
export type PaginasFixas = Record<string, PaginaFixa>;

/** Texto do cabeçalho no idioma (o do /admin; em branco = o padrão). */
export function textoCabecalho(cfg: PaginaFixa | undefined, idioma: Idioma, campo: keyof TextosCabecalho, padrao?: string): string | undefined {
  return cfg?.[idioma]?.[campo]?.trim() || padrao;
}
/** Os três textos de uma página no idioma (só os preenchidos). */
export function textosDaPagina(fixas: PaginasFixas | undefined, secao: string, idioma: Idioma = "pt"): TextosCabecalho {
  const t = fixas?.[secao]?.[idioma] || {};
  const limpo = (x?: string) => (x && x.trim() ? x.trim() : undefined);
  return { chamada: limpo(t.chamada), titulo: limpo(t.titulo), resumo: limpo(t.resumo) };
}
/** Estilo do cabeçalho: imagem (com o véu do site), cor/degradê (sem véu, letras pela claridade) ou a imagem padrão. */
export function estiloCabecalho(fundo: Fundo | undefined, imagemPadrao: string | null) {
  if (fundoLiso(fundo)) return { liso: true, escuro: fundoEscuro(fundo), css: fundoCss(fundo)!, credito: "", ajuste: null };
  return { liso: false, escuro: false, css: fundoCss(fundo, imagemPadrao), credito: fundo?.tipo === "imagem" ? fundo.credito || "" : "", ajuste: fundoAjuste(fundo) };
}
/** Fundo do topo da página inicial em CSS (`--banner` dos layouts) e o crédito da foto. */
export function bannerVitrine(fundo: Fundo | undefined, padraoUrl: string) {
  return { css: fundoCss(fundo, padraoUrl)!, credito: fundo?.tipo === "imagem" ? fundo.credito || "" : "", ajuste: fundoAjuste(fundo) ?? undefined };
}

// ── CONFIGURAÇÃO DO SITE EM ABAS (/admin) — o site descreve em lib/admin/configSite.ts ─────────────────────────────────────
/** Aba da Configuração: `campos` = NOMES dos campos do cadastro "configuracao" do site (lib/admin/site.tsx). Ids especiais:
 *  "inicio" (textos do topo em PT · EN · ES + fundo), "paginas" (uma sub-aba por página: textos + fundo) e "menu" (página de
 *  abertura). Campo do cadastro que não estiver em nenhuma aba aparece em "Outros" (nada se perde). */
export type AbaConfig = { id: string; nome: string; texto?: string; campos?: string[]; checks?: boolean };
export type ConfigSite = {
  abas: AbaConfig[];
  /** campos do registro onde a vitrine grava (o site lê os mesmos) */
  campoFundoTopo: string; campoPaginasFixas: string; campoPaginaInicial: string;
  /** imagem do topo quando o fundo é "padrão" */
  bannerPadrao: string;
  /** textos padrão do topo da página inicial (aparecem em cinza no /admin) */
  textosHome?: TextosCabecalho;
  /** páginas FIXAS do site (cada uma vira sub-aba). `titulo: false` = o título vem do próprio conteúdo. "paginas" = o padrão
   *  das páginas criadas em Páginas. */
  paginasFixas: { id: string; nome: string; titulo?: false; imagem?: string | null; padrao?: TextosCabecalho }[];
  /** opções da "Página de abertura" (além das páginas dinâmicas publicadas) */
  paginasAbertura: { caminho: string; nome: string }[];
  /** páginas DINÂMICAS (para a página de abertura) */
  dinamicas?: { colecao: string; caminho: (slug: string) => string; publicada: (d: any) => boolean; titulo: string };
  /** registro fixo (ex.: "geral"); sem ele = o registro ATIVO da coleção (sem ativo, o primeiro) */
  idDoc?: string;
  /** ITENS DO MENU na aba "menu" (mostrar/esconder e ordem por setas): a coleção dos itens (ex.: menu_site do admsite360) */
  menu?: {
    colecao: string; rotulo: string; ordem: string; grupo?: string;
    /** onde o item aparece (ex.: "local": menu/rodape/ambos) — só para mostrar ao lado do nome */
    local?: string;
    ligado: (d: any) => boolean; ligar: (sim: boolean) => Record<string, any>;
    /** tela de edição dos itens (textos, destinos, submenus) */
    editar?: string;
  };
  /** MENU FIXO no código (sites sem coleção de menu — viamob, petgo...): os itens e o CAMPO do registro onde grava
   *  [{ id, ligado }] na ordem escolhida. O site aplica com `ordenarMenuFixo`. */
  menuFixo?: { campo: string; itens: { id: string; rotulo: string; local?: string }[] };
};

// ── PRIMEIRA PÁGINA E CAMPANHAS (páginas com período de exibição) ───────────────────────────────────────────────────────
/** Vale AGORA? Período em milissegundos (vazio = sem limite). */
export function noPeriodo(de: unknown, ate: unknown, agora = Date.now()): boolean {
  const d = Number(de) || 0, a = Number(ate) || 0;
  return (!d || agora >= d) && (!a || agora <= a);
}
/** CAMPANHA ATIVA agora: página publicada marcada "Campanha", dentro do período — a que começou por último. */
export function campanhaAtiva<P extends { slug: string; campanha?: boolean; campanhaDe?: number | null; campanhaAte?: number | null }>(paginas: P[], agora = Date.now()): P | null {
  return paginas.filter((p) => p.campanha && p.slug && noPeriodo(p.campanhaDe, p.campanhaAte, agora))
    .sort((a, b) => (Number(b.campanhaDe) || 0) - (Number(a.campanhaDe) || 0))[0] ?? null;
}
/** "Primeira página do site": só caminhos do PRÓPRIO site (nunca /admin, /central nem endereço externo). */
export function primeiraPagina(v: unknown): string | null {
  const c = String(v ?? "").trim();
  return /^\/[a-z0-9][a-z0-9/_-]*$/i.test(c) && !c.startsWith("//") && !c.startsWith("/admin") && !c.startsWith("/central") ? c : null;
}
/** Para onde "/" vai: a campanha no período, senão a página de abertura (ou null = a página inicial do layout). */
export function destinoDaAbertura<P extends { slug: string; campanha?: boolean; campanhaDe?: number | null; campanhaAte?: number | null }>(
  paginas: P[], abertura: unknown, caminhoDaPagina: (slug: string) => string,
): string | null {
  const c = campanhaAtiva(paginas);
  if (c) return caminhoDaPagina(c.slug);
  const p = primeiraPagina(abertura);
  return p && p !== "/" ? p : null;
}

// ── CONTEÚDO DOS LAYOUTS (o adaptador do site monta; os textos já no idioma da tela) ────────────────────────────────────
/** Ícone por NOME (lista em components/vitrine/Icone.tsx; nome desconhecido = neutro). */
export type Cartao = { href: string; titulo: string; texto?: string; icone?: string; imagem?: string | null; data?: string; selo?: string; novaAba?: boolean };
export type Acao = { href: string; rotulo: string; sub?: string; icone?: string; novaAba?: boolean };
export type ListaVitrine = { id: string; chamada?: string; titulo: string; href?: string; itens: Cartao[] };
export type ConteudoVitrine = {
  idioma?: Idioma;
  /** nome do site/órgão/empresa */
  nome: string;
  /** frase da faixa institucional e do cabeçalho do Jornal ("Canal oficial...", o slogan) */
  slogan?: string;
  /** topo: textos (título com *destaque*; "\n" quebra) e o fundo em CSS */
  topo: { chamada?: string; titulo: string; resumo?: string; banner: string; credito?: string; ajuste?: Record<string, string> };
  /** botões do topo — o 1º é o PRINCIPAL (cor forte) */
  acoes: Acao[];
  /** contato direto em destaque (telefone, WhatsApp): "Ligue 181", "Fale no WhatsApp" */
  contato?: Acao;
  /** serviços / acesso rápido */
  atalhos: Cartao[];
  numeros: { valor: string; rotulo: string; href?: string; icone?: string }[];
  /** garantias/diferenciais (ícone + título + texto) */
  garantias: { titulo: string; texto: string; icone?: string }[];
  sobre?: { chamada?: string; titulo: string; textos: string[] };
  /** listas com FOTO (procurados, soluções, produtos, planos...) — a 1ª é a principal */
  listas: ListaVitrine[];
  noticias?: { titulo: string; href: string; itens: Cartao[] };
  passos: { titulo: string; texto: string }[];
  canais: Cartao[];
  cta?: { chamada?: string; titulo: string; texto?: string };
  /** busca da página inicial (layout Guiada) — formulário GET */
  busca?: { href: string; param: string; placeholder: string };
  /** aviso no rodapé da página Guiada (ex.: "Em emergência, ligue 190") */
  aviso?: string;
};

/** Rótulos da moldura e dos layouts nas 3 línguas (o conteúdo vem do adaptador). */
const ROTULOS = {
  verTodos: ["Ver todos", "See all", "Ver todos"], acessoRapido: ["Acesso rápido", "Quick access", "Acceso rápido"],
  servicos: ["Serviços", "Services", "Servicios"], escolha: ["Escolha o que você precisa.", "Choose what you need.", "Elija lo que necesita."],
  canais: ["Canais de atendimento", "Ways to reach us", "Canales de atención"], noticias: ["Notícias", "News", "Noticias"],
  ultimas: ["Últimas notícias", "Latest news", "Últimas noticias"], oQueProcura: ["O que você procura?", "What are you looking for?", "¿Qué busca?"],
  comoFunciona: ["Como funciona", "How it works", "Cómo funciona"], buscar: ["Buscar", "Search", "Buscar"],
  previa: ["Prévia do layout", "Layout preview", "Vista previa del diseño"], sairPrevia: ["Sair da prévia", "Exit preview", "Salir de la vista previa"],
  atalhos: ["Atalhos", "Shortcuts", "Accesos"], menu: ["Menu principal", "Main menu", "Menú principal"], destaque: ["Destaque", "Featured", "Destacado"],
} as const;
export function rotulo(idioma: Idioma | undefined, chave: keyof typeof ROTULOS): string {
  const i = idioma === "en" ? 1 : idioma === "es" ? 2 : 0;
  return ROTULOS[chave][i];
}

/** Menu fixo do site na ordem e visibilidade gravadas na Configuração (aba Menu do site): itens não gravados vão para o fim, na
 *  ordem do código; `ligado: false` some. */
export function ordenarMenuFixo<T extends { id: string }>(itens: T[], salvo: unknown): T[] {
  const lista = (Array.isArray(salvo) ? salvo : []).filter((x: any) => x && typeof x.id === "string") as { id: string; ligado?: boolean }[];
  const pos = new Map(lista.map((x, i) => [x.id, i]));
  const oculto = new Set(lista.filter((x) => x.ligado === false).map((x) => x.id));
  return itens.filter((x) => !oculto.has(x.id)).map((x, i) => ({ x, k: pos.get(x.id) ?? lista.length + i })).sort((a, b) => a.k - b.k).map((a) => a.x);
}
