"use client";
// Sem tela: sinal de vida do visitante (a cada 25 s) e 1 "acesso" por página vista — para a audiência do /admin → Painel.
// Montado uma vez no layout público; o "acesso" segue a rota (o layout não remonta entre as páginas).
import { useEffect } from "react";
import { usePathname } from "next/navigation";
import { registrarEvento, registrarPing } from "@/lib/audiencia";

export default function AudienciaTracker() {
  const rota = usePathname();
  useEffect(() => { registrarEvento("acesso"); }, [rota]);
  useEffect(() => {
    registrarPing();
    const t = setInterval(registrarPing, 25_000);
    return () => clearInterval(t);
  }, []);
  return null;
}
