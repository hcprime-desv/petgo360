import { redirect } from "next/navigation";
import { HomeApp, HomeClassico, HomeComunidade, HomeServicos } from "@/components/home/LayoutsPetgo";
import { HomeVitrine } from "@/components/vitrine/Homes";
import { lerConfigSite, lerPaginas } from "@/lib/site";
import { idiomaAtual } from "@/lib/idioma/servidor";
import { ehLayoutPetgo } from "@/lib/layoutsHome";
import { conteudoVitrine } from "@/lib/vitrineSite";
import { destinoDaAbertura, layoutVitrine } from "@/lib/vitrine/vitrine";

// PÁGINA INICIAL no LAYOUT do /admin → Modelos e fontes: os 9 do kit vitrine (Clássico = a página de sempre do PetGo,
// components/home/LayoutsPetgo.tsx) + os 3 do PetGo (App em destaque, Serviços, Comunidade). ?layout= mostra a prévia. Quem abre
// o endereço vai para a CAMPANHA no período (Páginas → "Campanha") ou para a página de abertura (Configuração → Menu do site) —
// menos nas prévias.
export const dynamic = "force-dynamic";

export default async function HomePage({ searchParams }: { searchParams: Promise<{ layout?: string; modelo?: string; previa?: string }> }) {
  const [config, paginas, sp, idioma] = await Promise.all([lerConfigSite(), lerPaginas(), searchParams, idiomaAtual()]);
  if (!sp?.layout && !sp?.modelo && !sp?.previa) {
    const destino = destinoDaAbertura(paginas, config.paginaInicial, (slug) => `/${slug}`);
    if (destino) redirect(destino);
  }
  const escolhido = sp?.layout || sp?.modelo || config.layoutHome;
  if (ehLayoutPetgo(escolhido)) {
    const Home = { app: HomeApp, servicos: HomeServicos, comunidade: HomeComunidade }[escolhido];
    return <Home config={config} />;
  }
  const conteudo = conteudoVitrine({ config, paginas }, idioma);
  const t = conteudo.topo;
  return (
    <HomeVitrine layout={layoutVitrine(escolhido)} conteudo={conteudo}
      classico={<HomeClassico config={config} topo={{ chamada: t.chamada || "", titulo: t.titulo, resumo: t.resumo || "", banner: t.banner, ajuste: t.ajuste }} />} />
  );
}
