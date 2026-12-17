import MolduraSite from "@/components/MolduraSite";
import "../vitrine.css";
import ChatSite from "@/components/site/ChatSite";
import AudienciaTracker from "@/components/public/AudienciaTracker";
import { lerConfigSite, lerPaginas } from "@/lib/site";
import { IdiomaProvider, TradutorPagina } from "@/components/idioma/IdiomaSite";
import { idiomaAtual } from "@/lib/idioma/servidor";
import { REVISADAS } from "@/lib/idioma/revisadas";

// Configuração do site (/admin ou admsite360) lida a cada acesso; no navegador segue ao vivo.
export const dynamic = "force-dynamic";

export default async function PublicLayout({ children }: { children: React.ReactNode }) {
  const [config, paginas, idioma] = await Promise.all([lerConfigSite(), lerPaginas(), idiomaAtual()]);
  // site-modelo = onde valem os visuais escolhidos no /admin → Modelos e fontes (só as páginas públicas); a MOLDURA segue o
  // LAYOUT do site (kit vitrine — components/MolduraSite.tsx; a barra de idiomas vem dentro dela)
  return (
    <IdiomaProvider idioma={idioma}>
    <TradutorPagina revisadas={REVISADAS} />
    <div className="site-modelo" style={{ flex: 1, display: "flex", flexDirection: "column" }}>
      <MolduraSite config={config} paginas={paginas}>{children}</MolduraSite>
      <ChatSite config={config} />
      <AudienciaTracker />
    </div>
    </IdiomaProvider>
  );
}
