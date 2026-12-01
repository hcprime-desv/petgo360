import { lerConfigSite } from "@/lib/site";
import { lerConfigModelos } from "@/lib/configModelos";
import { layoutDe } from "@/lib/layoutsHome";
import { HomeApp, HomeClassico, HomeComunidade, HomeDividida, HomeLateral, HomeMosaico, HomeServicos } from "@/components/home/LayoutsPetgo";

// Página inicial do PetGo360: o LAYOUT escolhido no /admin → Modelos e fontes (lib/layoutsHome.ts; campo `layout_home` da
// Configuração do site) ou ?layout= (prévia). Os blocos são os mesmos em todos (components/home/Blocos.tsx).
export default async function HomePage({ searchParams }: { searchParams: Promise<{ layout?: string }> }) {
  const [config, modelos, sp] = await Promise.all([lerConfigSite(), lerConfigModelos(), searchParams]);
  const layout = layoutDe(sp?.layout || modelos.escolha.layoutHome);
  const Home = { classico: HomeClassico, app: HomeApp, servicos: HomeServicos, comunidade: HomeComunidade, lateral: HomeLateral, dividida: HomeDividida, mosaico: HomeMosaico }[layout];
  return <Home config={config} />;
}
