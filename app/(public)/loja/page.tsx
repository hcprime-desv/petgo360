import type { Metadata } from "next";
import LojaSite from "@/components/site/LojaSite";
import CabecalhoPagina from "@/components/site/CabecalhoPagina";

export const metadata: Metadata = {
  title: "Loja PetGo360 — Backup, Clube e serviços para o seu pet",
  description: "Contrate o Backup na nuvem, o Clube PetGo, recursos e serviços de parceiros com Pix. Ativa na hora no app e você ganha pontos.",
};

export default function LojaPage() {
  return (
    <>
      <CabecalhoPagina secao="loja" />
      <section className="section pagina-corpo" style={{ paddingTop: 36 }}><div className="container"><LojaSite /></div></section>
    </>
  );
}
