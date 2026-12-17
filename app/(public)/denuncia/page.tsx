import type { Metadata } from "next";
import DenunciaPet from "@/components/site/DenunciaPet";
import { lerConfigSite } from "@/lib/site";
import CabecalhoPagina from "@/components/site/CabecalhoPagina";

export const metadata: Metadata = {
  title: "Pet Denúncia — Sua voz na proteção dos animais",
  description: "Serviço de utilidade pública do PetGo360: denúncia ANÔNIMA de maus-tratos a animais, encaminhada ao órgão competente do seu município.",
};

export default async function DenunciaPage() {
  const config = await lerConfigSite();
  return (
    <>
      <CabecalhoPagina secao="denuncia">
        <p className="ciano" style={{ fontWeight: 800, fontSize: 21, margin: "2px 0 8px" }}>Sua voz na proteção dos animais</p>
      </CabecalhoPagina>
      <section className="section pagina-corpo" style={{ paddingTop: 36 }}>
        <div className="container">
          <DenunciaPet whatsapp={config.whatsapp} />
        </div>
      </section>
    </>
  );
}
