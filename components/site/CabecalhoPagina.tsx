// Cabeçalho das páginas (kit vitrine): textos PT · EN · ES e fundo de /admin → Configuração do site → Páginas (lib/admin/
// configSite.ts: id da página, imagem e textos padrão); a página do /admin pode ter chamada e fundo próprios. Componente de
// SERVIDOR (lê a configuração a cada acesso). `children` = o que vem abaixo do resumo (ex.: o slogan da Pet Denúncia).
import { CabecalhoVitrine } from "@/components/vitrine/Pecas";
import { lerConfigSite } from "@/lib/site";
import { idiomaAtual } from "@/lib/idioma/servidor";
import { CONFIG_SITE } from "@/lib/admin/configSite";
import { textosDaPagina } from "@/lib/vitrine/vitrine";
import type { Fundo } from "@/lib/admin/tipos";

export default async function CabecalhoPagina({ secao, titulo, chamada, resumo, fundo, children }: {
  secao: string; titulo?: string; chamada?: string; resumo?: string; fundo?: Fundo; children?: React.ReactNode;
}) {
  const [c, idioma] = await Promise.all([lerConfigSite(), idiomaAtual()]);
  const t = textosDaPagina(c.paginasFixas, secao, idioma);
  const cfg = c.paginasFixas?.[secao];
  const info = CONFIG_SITE.paginasFixas.find((p) => p.id === secao);
  const proprio = fundo?.tipo && fundo.tipo !== "padrao" ? fundo : undefined;
  const tituloFinal = info?.titulo === false ? titulo : t.titulo || titulo || info?.padrao?.titulo;
  return (
    <CabecalhoVitrine titulo={tituloFinal || ""} chamada={chamada || t.chamada || info?.padrao?.chamada} resumo={resumo || t.resumo || info?.padrao?.resumo}
      fundo={proprio ?? cfg?.fundo} imagemPadrao={info?.imagem ?? null}>{children}</CabecalhoVitrine>
  );
}
