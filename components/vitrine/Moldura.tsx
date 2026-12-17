"use client";
// CÓPIA gerada por scripts/copiar-vitrine-site.py — NÃO edite aqui: altere em packages/layout/src/sites/vitrine e copie de novo.
// VITRINE — MOLDURA DO SITE (dono, 01/12/2026, no Portal 181: "o layout não pode ser só da página inicial — vale para TODA a
// aplicação, menos /admin"). O layout escolhido no /admin → Modelos e fontes decide a moldura de TODAS as páginas públicas:
// Clássico, Institucional, Impacto, Guiada e Compacto = o topo de sempre do site (`cabecalho`); Menu lateral, Tela dividida,
// Mosaico e Jornal = a navegação própria deles (aqui). PRÉVIA: ?layout=<id> fica guardada NA ABA (sessionStorage) enquanto se
// navega; "Sair da prévia" (?previa=sair) limpa. Cópia do kit (packages/layout/src/sites/vitrine) — copiar-vitrine-site.py.
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { ChevronRight, Eye, Search, X } from "lucide-react";
import { CHAVE_PREVIA_LAYOUT, COM_MOLDURA, LAYOUTS_VITRINE, layoutVitrine, rotulo, type Acao, type Idioma, type IdLayout } from "@/lib/vitrine/vitrine";
import { IconeVitrine, TituloDestaque } from "./Pecas";

export type ItemMoldura = { href: string; rotulo: string; grupo?: string; icone?: string; novaAba?: boolean };

/** Layout em uso: a prévia da aba (?layout= / sessionStorage) ou o salvo na Configuração. */
export function useLayoutVitrine(salvo: unknown) {
  const rota = usePathname() || "/";
  const [previa, setPrevia] = useState<IdLayout | null>(null);
  useEffect(() => {
    let v: string | null = null;
    try {
      const q = new URLSearchParams(window.location.search);
      v = q.get("layout") || q.get("modelo");
      if (q.get("previa") === "sair") { [CHAVE_PREVIA_LAYOUT, "previa-visual", "previa-fonte"].forEach((k) => sessionStorage.removeItem(k)); v = null; }
      else if (v && LAYOUTS_VITRINE.some((l) => l.id === v)) sessionStorage.setItem(CHAVE_PREVIA_LAYOUT, v);
      else v = sessionStorage.getItem(CHAVE_PREVIA_LAYOUT);
    } catch { /* sem sessionStorage: só a URL */ }
    setPrevia(v && LAYOUTS_VITRINE.some((l) => l.id === v) ? (v as IdLayout) : null);
  }, [rota]);
  return { layout: layoutVitrine(previa || salvo), previa };
}

const ehAtual = (href: string, rota: string) => (href === "/" ? rota === "/" : rota === href || rota.startsWith(href + "/"));
function iconePadrao(href: string) {
  if (href === "/") return "home";
  if (/noticia|blog|novidade/.test(href)) return "megaphone";
  if (/contato|fale/.test(href)) return "mail";
  if (/solucao|servico|produto|recurso/.test(href)) return "layers";
  if (/plano|preco|loja/.test(href)) return "shopping-bag";
  if (/busca/.test(href)) return "search";
  return "book-open";
}
function Ir({ i, className, h }: { i: ItemMoldura; className?: string; h: (s: string) => string }) {
  const externo = /^(https?:|mailto:|tel:)/.test(i.href) || i.novaAba;
  return externo
    ? <a href={i.href} className={className} target={i.novaAba ? "_blank" : undefined} rel={i.novaAba ? "noopener noreferrer" : undefined}>{i.rotulo}</a>
    : <Link href={h(i.href)} className={className}>{i.rotulo}</Link>;
}

function AvisoPrevia({ layout, idioma }: { layout: IdLayout; idioma?: Idioma }) {
  const nome = LAYOUTS_VITRINE.find((l) => l.id === layout)?.nome;
  return (
    <div className="ml-previa" role="status" data-sem-traducao>
      <Eye size={15} /> {rotulo(idioma, "previa")}: <b>{nome}</b>
      <a href="/?previa=sair" title="Voltar ao layout salvo"><X size={14} /> {rotulo(idioma, "sairPrevia")}</a>
    </div>
  );
}

export default function MolduraVitrine(p: {
  /** layout salvo na Configuração (a prévia da aba vale antes) */
  layoutSalvo: unknown;
  idioma?: Idioma;
  /** itens do menu (com `grupo` = submenu/coluna) */
  itens: ItemMoldura[];
  /** botão principal (forte) e o contato direto */
  acao?: Acao; contato?: Acao;
  /** chamada fixa da Tela dividida (os textos do topo da página inicial) */
  topo: { chamada?: string; titulo: string; resumo?: string; banner: string; credito?: string; ajuste?: Record<string, string> };
  slogan?: string;
  buscaHref?: string;
  /** logo para fundo claro e para fundo escuro (o do site) */
  logo: React.ReactNode; logoBranco: React.ReactNode;
  /** botão claro/escuro do site */
  botaoTema?: React.ReactNode;
  /** topo de sempre do site (clássico e afins) e uma faixa acima de tudo nos layouts de moldura (idiomas, avisos) */
  cabecalho: React.ReactNode; faixa?: React.ReactNode;
  rodape: React.ReactNode;
  /** rotas que nunca usam a moldura (ex.: /central) */
  semMoldura?: string[];
  children: React.ReactNode;
}) {
  const rota = usePathname() || "/";
  const { layout, previa } = useLayoutVitrine(p.layoutSalvo);
  const aviso = previa ? <AvisoPrevia layout={layout} idioma={p.idioma} /> : null;
  const h = (href: string) => (href === "/" && previa ? `/?layout=${previa}` : href);
  const lista = p.itens;
  const busca = p.buscaHref ? <Link href={p.buscaHref} className="busca" aria-label={rotulo(p.idioma, "buscar")}><Search size={19} /></Link> : null;
  const acao = p.acao ? (cls: string, tam = 16) => (
    /^(https?:|tel:|mailto:)/.test(p.acao!.href)
      ? <a href={p.acao!.href} className={cls}><IconeVitrine nome={p.acao!.icone || "send"} tamanho={tam} /> {p.acao!.rotulo}</a>
      : <Link href={p.acao!.href} className={cls}><IconeVitrine nome={p.acao!.icone || "send"} tamanho={tam} /> {p.acao!.rotulo}</Link>
  ) : null;

  if (p.semMoldura?.some((r) => rota.startsWith(r)) || !COM_MOLDURA.includes(layout)) {
    return <>{p.cabecalho}<main id="conteudo">{p.children}</main>{p.rodape}{aviso}</>;
  }

  if (layout === "lateral") {
    const grupos = new Map<string, ItemMoldura[]>();
    const soltos: (ItemMoldura | { grupo: string })[] = [];
    lista.forEach((i) => {
      if (!i.grupo) return soltos.push(i);
      if (!grupos.has(i.grupo)) { grupos.set(i.grupo, []); soltos.push({ grupo: i.grupo }); }
      grupos.get(i.grupo)!.push(i);
    });
    return (
      <div className="ml-lat">
        <aside className="hm-lat-barra">
          <Link href={h("/")} className="hm-lat-logo">{p.logoBranco}</Link>
          <nav aria-label={rotulo(p.idioma, "menu")}>
            {soltos.map((g) => "href" in g ? (
              <Link key={g.href + g.rotulo} href={h(g.href)} className={ehAtual(g.href, rota) ? "ativo" : ""}><IconeVitrine nome={g.icone || iconePadrao(g.href)} tamanho={18} /><span>{g.rotulo}</span></Link>
            ) : (
              <div key={g.grupo} className="ml-lat-grupo">
                <small>{g.grupo}</small>
                {grupos.get(g.grupo)!.map((i) => <Link key={i.href + i.rotulo} href={h(i.href)} className={ehAtual(i.href, rota) ? "ativo" : ""}><IconeVitrine nome={i.icone || iconePadrao(i.href)} tamanho={18} /><span>{i.rotulo}</span></Link>)}
              </div>
            ))}
          </nav>
          <div className="hm-lat-rodape">
            {p.acao && <Link href={p.acao.href} className="hm-lat-acao"><IconeVitrine nome={p.acao.icone || "send"} tamanho={18} /><span><b>{p.acao.rotulo}</b>{p.acao.sub && <small>{p.acao.sub}</small>}</span></Link>}
            {busca}
            {p.botaoTema}
          </div>
        </aside>
        <div className="ml-lat-corpo">
          {p.faixa}
          <main id="conteudo">{p.children}</main>
          {p.rodape}
        </div>
        {aviso}
      </div>
    );
  }

  if (layout === "dividida") {
    return (
      <div className={`ml-div${rota === "/" ? " ml-div-inicio" : ""}`}>
        <aside className="ml-div-painel" style={{ ["--banner" as any]: p.topo.banner, ...(p.topo.ajuste ?? {}) }} data-ajuste={p.topo.ajuste ? "" : undefined}>
          <Link href={h("/")} className="hm-div-logo">{p.logoBranco}</Link>
          <div className="hm-div-chamada">
            {p.topo.chamada && <span className="eyebrow">{p.topo.chamada}</span>}
            <h1><TituloDestaque texto={p.topo.titulo} /></h1>
            {p.topo.resumo && <p>{p.topo.resumo}</p>}
            <div className="hm-div-acoes">
              {p.acao && <Link href={p.acao.href} className="btn ml-btn-forte btn-grande"><IconeVitrine nome={p.acao.icone || "send"} tamanho={22} /><span><b>{p.acao.rotulo}</b>{p.acao.sub && <small>{p.acao.sub}</small>}</span></Link>}
              {p.contato && <a href={p.contato.href} className="btn hm-btn-vidro btn-grande"><IconeVitrine nome={p.contato.icone || "phone"} tamanho={22} /><span><b>{p.contato.rotulo}</b>{p.contato.sub && <small>{p.contato.sub}</small>}</span></a>}
            </div>
          </div>
          {p.topo.credito ? <small className="hm-div-credito">{p.topo.credito}</small> : <span />}
        </aside>
        <div className="ml-div-corpo">
          {p.faixa}
          <div className="ml-div-topo">
            <nav aria-label={rotulo(p.idioma, "menu")}>{lista.map((i) => <Ir key={i.href + i.rotulo} i={i} h={h} className={ehAtual(i.href, rota) ? "ativo" : ""} />)}</nav>
            {busca}
            {p.botaoTema}
          </div>
          <main id="conteudo">{p.children}</main>
          {p.rodape}
        </div>
        {aviso}
      </div>
    );
  }

  if (layout === "mosaico") {
    return (
      <>
        {p.faixa}
        <header className="ml-mos-topo">
          <div className="container">
            <Link href={h("/")} className="hm-mos-logo">{p.logo}</Link>
            <nav aria-label={rotulo(p.idioma, "menu")}>{lista.map((i) => <Ir key={i.href + i.rotulo} i={i} h={h} className={ehAtual(i.href, rota) ? "ativo" : ""} />)}</nav>
            {busca}
            {p.botaoTema}
            {acao?.("btn ml-btn-forte")}
          </div>
        </header>
        <main id="conteudo">{p.children}</main>
        {p.rodape}
        {aviso}
      </>
    );
  }

  // jornal
  const hoje = new Date().toLocaleDateString(p.idioma === "en" ? "en-US" : p.idioma === "es" ? "es-ES" : "pt-BR", { weekday: "long", day: "numeric", month: "long", year: "numeric", timeZone: "America/Sao_Paulo" });
  return (
    <>
      {p.faixa}
      <div className="hm-jor-faixa">
        <div className="container">
          <span suppressHydrationWarning>{hoje}</span>
          {p.contato ? <span><a href={p.contato.href}>{p.contato.rotulo}</a>{p.contato.sub ? ` · ${p.contato.sub}` : ""}</span> : <span />}
          {busca}
          {p.botaoTema}
        </div>
      </div>
      <header className="hm-jor-cab container">
        <Link href={h("/")} className="hm-jor-logo">{p.logo}</Link>
        {p.slogan && <p>{p.slogan}</p>}
      </header>
      <nav className="hm-jor-menu" aria-label={rotulo(p.idioma, "menu")}>
        <div className="container">
          {lista.map((i) => <Ir key={i.href + i.rotulo} i={i} h={h} className={ehAtual(i.href, rota) ? "ativo" : ""} />)}
          {p.acao && <Link href={p.acao.href} className="ml-jor-denunciar">{p.acao.rotulo} <ChevronRight size={14} /></Link>}
        </div>
      </nav>
      <main id="conteudo" className="ml-jor-conteudo">{p.children}</main>
      {p.rodape}
      {aviso}
    </>
  );
}
