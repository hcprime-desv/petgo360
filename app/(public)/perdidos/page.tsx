import type { Metadata } from "next";
import PetsPerdidos from "@/components/site/PetsPerdidos";
import CabecalhoPagina from "@/components/site/CabecalhoPagina";

export const metadata: Metadata = {
  title: "Pets perdidos e encontrados",
  description: "Serviço gratuito do PetGo360: registre um pet perdido ou encontrado com foto. O reconhecimento pela foto avisa o tutor e quem encontrou.",
};

export default function PerdidosPage() {
  return (
    <>
      <CabecalhoPagina secao="perdidos" />
      <section className="section pagina-corpo" style={{ paddingTop: 36 }}>
        <div className="container">
          <PetsPerdidos />
        </div>
      </section>
    </>
  );
}
