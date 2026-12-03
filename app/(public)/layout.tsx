import MolduraSite from "@/components/MolduraSite";
import ChatSite from "@/components/site/ChatSite";
import { lerConfigSite } from "@/lib/site";
import { lerConfigModelos } from "@/lib/configModelos";
import { BarraIdioma, IdiomaProvider, TradutorPagina } from "@/components/idioma/IdiomaSite";
import { idiomaAtual } from "@/lib/idioma/servidor";
import { REVISADAS } from "@/lib/idioma/revisadas";

// Configuração do site (/admin ou admsite360) lida a cada acesso; no navegador segue ao vivo.
export const dynamic = "force-dynamic";

export default async function PublicLayout({ children }: { children: React.ReactNode }) {
  const [config, modelos, idioma] = await Promise.all([lerConfigSite(), lerConfigModelos(), idiomaAtual()]);
  // site-modelo = onde valem os visuais escolhidos no /admin → Modelos e fontes (só as páginas públicas); a MOLDURA (topo de
  // sempre, menu lateral, tela dividida ou mosaico) segue o LAYOUT do site (lib/layoutsHome.ts)
  return (
    <IdiomaProvider idioma={idioma}>
    <TradutorPagina revisadas={REVISADAS} />
    <BarraIdioma />
    <div className="site-modelo" style={{ flex: 1, display: "flex", flexDirection: "column" }}>
      <MolduraSite config={config} layoutSalvo={modelos.escolha.layoutHome || ""}>{children}</MolduraSite>
      <ChatSite config={config} />
    </div>
    </IdiomaProvider>
  );
}
