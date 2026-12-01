import type { Metadata } from "next";
import DenunciaPet from "@/components/site/DenunciaPet";
import { lerConfigSite } from "@/lib/site";

export const metadata: Metadata = {
  title: "Pet Denúncia — Sua voz na proteção dos animais",
  description: "Serviço de utilidade pública do PetGo360: denúncia ANÔNIMA de maus-tratos a animais, encaminhada ao órgão competente do seu município.",
};

export default async function DenunciaPage() {
  const config = await lerConfigSite();
  return (
    <>
      <section className="pagina-cab com-imagem" style={{ ["--cab-img" as any]: "url('/images/secoes/denuncia.jpg')" }}>
        <div className="container">
          <span className="eyebrow">Anônimo · utilidade pública</span>
          <h1>Pet Denúncia</h1>
          <p className="ciano" style={{ fontWeight: 800, fontSize: 21, margin: "2px 0 8px" }}>Sua voz na proteção dos animais</p>
          <p>Viu um animal sendo maltratado, abandonado, sem comida ou acorrentado? Denuncie. Não registramos quem denuncia: a nossa central encaminha a denúncia ao órgão competente do seu município — também pelo WhatsApp e pelo app.</p>
        </div>
      </section>
      <section className="section pagina-corpo" style={{ paddingTop: 36 }}>
        <div className="container">
          <DenunciaPet whatsapp={config.whatsapp} />
        </div>
      </section>
    </>
  );
}
