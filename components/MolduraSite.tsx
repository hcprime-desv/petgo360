"use client";
// MOLDURA DO SITE = a do kit vitrine (packages/layout/src/sites/vitrine/Moldura.tsx) com as peças do PetGo360: o topo de sempre
// (Avisos + Header), o rodapé, os logos e o botão claro/escuro. O layout vem do /admin → Modelos e fontes (ao vivo): Menu lateral,
// Tela dividida, Mosaico e Jornal trazem a navegação própria; os demais (e os 3 do PetGo) usam o topo de sempre.
// Links "#chat" abrem o chat do site.
import { useEffect } from "react";
import MolduraVitrine from "@/components/vitrine/Moldura";
import { Footer, Header, Logo } from "./Moldura";
import Avisos from "./site/Avisos";
import { BotaoTemaSite } from "./public/TemaSite";
import { BarraIdioma, useIdioma } from "@/components/idioma/IdiomaSite";
import { useConfigSite, usePaginasSite } from "@/lib/siteAoVivo";
import { conteudoVitrine, menuVitrine } from "@/lib/vitrineSite";
import type { ConfigSite, PaginaSite } from "@/lib/site";

export default function MolduraSite({ config, paginas, children }: { config: ConfigSite; paginas: PaginaSite[]; children: React.ReactNode }) {
  const fonte = { config: useConfigSite(config), paginas: usePaginasSite(paginas) };
  const idioma = useIdioma();
  useEffect(() => {
    const clique = (e: MouseEvent) => {
      const a = (e.target as HTMLElement | null)?.closest?.('a[href="#chat"], a[href="/#chat"]');
      if (a) { e.preventDefault(); window.dispatchEvent(new Event("chat-site:abrir")); }
    };
    document.addEventListener("click", clique);
    return () => document.removeEventListener("click", clique);
  }, []);
  const v = conteudoVitrine(fonte, idioma);
  return (
    <MolduraVitrine
      layoutSalvo={fonte.config.layoutHome} idioma={idioma} itens={menuVitrine(fonte)} acao={v.acoes[0]} contato={v.contato}
      topo={v.topo} slogan={v.slogan}
      logo={<Logo />} logoBranco={<Logo branco />} botaoTema={fonte.config.temaBotao ? <BotaoTemaSite /> : null}
      cabecalho={<><BarraIdioma /><Header config={config} /></>} faixa={<><BarraIdioma /><Avisos /></>}
      rodape={<Footer config={config} />}
    >{children}</MolduraVitrine>
  );
}
