"use client";
// MOLDURA DO SITE do PetGo360 (dono, 01/12/2026 — o layout vale em TODAS as páginas públicas, menos /admin). Clássico, App em
// destaque, Serviços e Comunidade = o topo de sempre (Header); Menu lateral, Tela dividida e Mosaico = a navegação própria. O
// layout vem da Configuração (layout_home) ou da PRÉVIA da aba (?layout=, sessionStorage; "Sair da prévia" limpa).
// Mesmo desenho das molduras do Portal 181 (classes ml-*, app/modelos.css).
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { BookOpen, Download, Eye, Home, Lock, MapPin, QrCode, Search, ShieldAlert, ShoppingBag, Stethoscope, X } from "lucide-react";
import { Footer, Header, LINKS, Logo } from "./Moldura";
import { BotaoTemaSite } from "./public/TemaSite";
import Avisos from "./site/Avisos";
import { CelularApp, Lojas } from "./home/Blocos";
import { COM_MOLDURA, LAYOUTS_HOME, layoutDe, type IdLayout } from "@/lib/layoutsHome";
import { useConfigSite } from "@/lib/siteAoVivo";
import type { ConfigSite } from "@/lib/site";

const CHAVE_PREVIA = "previa-layout";

function useLayoutSite(salvo: string) {
  const rota = usePathname() || "/";
  const [previa, setPrevia] = useState<string | null>(null);
  useEffect(() => {
    let v: string | null = null;
    try {
      const q = new URLSearchParams(window.location.search);
      v = q.get("layout");
      if (q.get("previa") === "sair") { ["previa-layout", "previa-visual", "previa-fonte"].forEach((k) => sessionStorage.removeItem(k)); v = null; }
      else if (v && LAYOUTS_HOME.some((l) => l.id === v)) sessionStorage.setItem(CHAVE_PREVIA, v);
      else v = sessionStorage.getItem(CHAVE_PREVIA);
    } catch { /* sem sessionStorage */ }
    setPrevia(v && LAYOUTS_HOME.some((l) => l.id === v) ? v : null);
  }, [rota]);
  return { layout: layoutDe(previa || salvo), previa };
}

function icone(href: string) {
  if (href === "/" || href === "/#inicio") return <Home size={18} />;
  if (href.includes("modulos")) return <ShoppingBag size={18} />;
  if (href.includes("veterinarios")) return <Stethoscope size={18} />;
  if (href.includes("como-funciona")) return <QrCode size={18} />;
  if (href.startsWith("/guia")) return <MapPin size={18} />;
  if (href.startsWith("/loja")) return <ShoppingBag size={18} />;
  if (href.startsWith("/perdidos")) return <Search size={18} />;
  if (href.startsWith("/denuncia")) return <ShieldAlert size={18} />;
  if (href.startsWith("/admin")) return <Lock size={18} />;
  return <BookOpen size={18} />;
}
const ehAtual = (href: string, rota: string) => (href.startsWith("/#") || href === "/" ? false : rota === href || rota.startsWith(href + "/"));
/** Itens soltos (os grupos viram os próprios itens) */
const planos = () => LINKS.flatMap((l) => (l.filhos ? l.filhos : [l]));

function AvisoPrevia({ layout }: { layout: IdLayout }) {
  return (
    <div className="ml-previa" role="status">
      <Eye size={15} /> Pré-visualização: <b>{LAYOUTS_HOME.find((l) => l.id === layout)?.nome}</b>
      <a href="/?previa=sair"><X size={14} /> Sair da prévia</a>
    </div>
  );
}

export default function MolduraSite({ config, layoutSalvo, children }: { config: ConfigSite; layoutSalvo: string; children: React.ReactNode }) {
  const c = useConfigSite(config);
  const rota = usePathname() || "/";
  const { layout, previa } = useLayoutSite(layoutSalvo);
  const aviso = previa ? <AvisoPrevia layout={layout} /> : null;
  // na prévia, o que leva à página inicial (/ e /#ancora) leva ao layout em prévia
  const h = (href: string) => (previa && (href === "/" || href.startsWith("/#")) ? `/?layout=${previa}${href.slice(1)}` : href);

  if (!COM_MOLDURA.includes(layout)) {
    return (<><Header config={config} /><main id="conteudo">{children}</main><Footer config={config} />{aviso}</>);
  }

  if (layout === "lateral") {
    return (
      <div className="ml-lat">
        <aside className="hm-lat-barra">
          <Link href={h("/")} className="hm-lat-logo"><Logo branco /></Link>
          <nav aria-label="Menu principal">
            {LINKS.map((l) => l.filhos ? (
              <div key={l.rotulo} className="ml-lat-grupo">
                <small>{l.rotulo}</small>
                {l.filhos.map((f) => <Link key={f.href} href={f.href} className={ehAtual(f.href, rota) ? "ativo" : ""}>{icone(f.href)}<span>{f.rotulo}</span></Link>)}
              </div>
            ) : <Link key={l.href} href={h(l.href)} className={ehAtual(l.href, rota) || (l.href === "/#inicio" && rota === "/") ? "ativo" : ""}>{icone(l.href)}<span>{l.rotulo}</span></Link>)}
          </nav>
          <div className="hm-lat-rodape">
            <Link href={h("/#baixar")} className="hm-lat-181"><Download size={18} /><span><b>Baixar o app</b><small>grátis para 1 pet</small></span></Link>
            {c.temaBotao && <BotaoTemaSite />}
          </div>
        </aside>
        <div className="ml-lat-corpo">
          <Avisos />
          <main id="conteudo">{children}</main>
          <Footer config={config} />
        </div>
        {aviso}
      </div>
    );
  }

  if (layout === "dividida") {
    return (
      <div className={`ml-div${rota === "/" ? " ml-div-inicio" : ""}`}>
        <aside className="ml-div-painel pg-div-painel">
          <Link href={h("/")} className="hm-div-logo"><Logo branco /></Link>
          <div className="hm-div-chamada">
            <span className="eyebrow">O gestor da vida do seu pet</span>
            <h1>Vacinas, saúde e <span className="g">tudo do seu pet</span> no celular.</h1>
            <div className="pg-lojas"><Lojas config={c} /></div>
          </div>
          <CelularApp className="pg-cel-painel" />
        </aside>
        <div className="ml-div-corpo">
          <div className="ml-div-topo">
            <nav aria-label="Menu principal">{planos().map((i) => <Link key={i.href + i.rotulo} href={h(i.href)} className={ehAtual(i.href, rota) ? "ativo" : ""}>{i.rotulo}</Link>)}</nav>
            {c.temaBotao && <BotaoTemaSite />}
          </div>
          <Avisos />
          <main id="conteudo">{children}</main>
          <Footer config={config} />
        </div>
        {aviso}
      </div>
    );
  }

  // mosaico
  return (
    <>
      <header className="ml-mos-topo">
        <div className="container">
          <Link href={h("/")} className="hm-mos-logo"><span className="logo-tema-claro"><Logo /></span><span className="logo-tema-escuro"><Logo branco /></span></Link>
          <nav aria-label="Menu principal">{planos().map((i) => <Link key={i.href + i.rotulo} href={h(i.href)} className={ehAtual(i.href, rota) ? "ativo" : ""}>{i.rotulo}</Link>)}</nav>
          {c.temaBotao && <BotaoTemaSite />}
          <Link href={h("/#baixar")} className="btn btn-primary"><Download size={16} /> Baixar o app</Link>
        </div>
      </header>
      <Avisos />
      <main id="conteudo">{children}</main>
      <Footer config={config} />
      {aviso}
    </>
  );
}
