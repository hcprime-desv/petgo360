import type { Metadata } from "next";
import GuiaPet from "@/components/site/GuiaPet";
import CabecalhoPagina from "@/components/site/CabecalhoPagina";

export const metadata: Metadata = {
  title: "Guia Pet — veterinários, pet shops, banho e tosa perto de você",
  description: "Encontre no mapa clínicas veterinárias, hospitais 24 h, pet shops, banho e tosa, hotéis, adestradores, farmácias veterinárias e ONGs perto de você — com trajeto, telefone e horário.",
};

export default function GuiaPage() {
  return (
    <>
      <CabecalhoPagina secao="guia" />
      <section className="section pagina-corpo" style={{ paddingTop: 36 }}>
        <div className="container">
          <GuiaPet />
        </div>
      </section>
    </>
  );
}
