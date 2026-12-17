// AUDIÊNCIA do site (mesmo modelo do Portal 181) — só CONTAGENS agregadas, nada que identifique o visitante ou quem denuncia:
// - `audienciaSessoes/{visitanteId}`: 1 documento por visitante com o último sinal de vida (`ultimoPing`) → "visitantes agora";
// - `audienciaContadores/{AAAA-MM-DD_HH}` (UTC): 1 documento por hora com contadores somados atomicamente.
// Quem lê: /admin → Painel (components/admin/PainelPetgo.tsx) e Relatórios.
import { gravarComId, incrementarCampos } from "./firebase/gen";
import { obterVisitanteId } from "./visitante";

export const JANELA_ATIVO_MS = 60_000;

function chaveHoraAtual(): { chave: string; data: string; hora: number } {
  const agora = new Date();
  const data = agora.toISOString().slice(0, 10);
  const hora = agora.getUTCHours();
  return { chave: `${data}_${String(hora).padStart(2, "0")}`, data, hora };
}

export async function registrarPing(): Promise<void> {
  try { await gravarComId("audienciaSessoes", obterVisitanteId(), { ultimoPing: Date.now() }); } catch { /* telemetria nunca atrapalha o visitante */ }
}

export type EventoAudiencia = "acesso" | "denunciaIniciada" | "denunciaConcluida";
const CAMPO_POR_EVENTO: Record<EventoAudiencia, string> = { acesso: "acessos", denunciaIniciada: "denunciasIniciadas", denunciaConcluida: "denunciasConcluidas" };

export async function registrarEvento(tipo: EventoAudiencia): Promise<void> {
  try {
    const { chave, data, hora } = chaveHoraAtual();
    await incrementarCampos("audienciaContadores", chave, { [CAMPO_POR_EVENTO[tipo]]: 1 }, { data, hora });
  } catch { /* idem */ }
}
