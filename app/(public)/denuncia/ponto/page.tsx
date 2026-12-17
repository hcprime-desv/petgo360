import type { Metadata } from "next";
import CadastroPuc from "@/components/site/CadastroPuc";
import CabecalhoPagina from "@/components/site/CabecalhoPagina";

export const metadata: Metadata = {
  title: "Receba denúncias de maus-tratos — cadastro de ONGs e protetores",
  description: "ONGs e protetores independentes se cadastram para receber as denúncias de maus-tratos a animais da sua região (Pet Denúncia).",
};

export default function CadastroPontoPage() {
  return (
    <>
      <CabecalhoPagina secao="ponto" />
      <section className="section pagina-corpo" style={{ paddingTop: 36 }}><div className="container"><CadastroPuc /></div></section>
    </>
  );
}
