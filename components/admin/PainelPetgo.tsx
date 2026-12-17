"use client";

// Painel do /admin do PetGo360 (como o do Portal 181): AUDIÊNCIA do site (visitantes agora, páginas vistas e o funil da Pet
// Denúncia nas últimas 24 h, acessos por hora) e o resumo do conteúdo e dos interessados. Lê as contagens agregadas gravadas pelo
// próprio site (lib/audiencia.ts) — nada que identifique o visitante ou quem denuncia. Arquivo DO SITE (não é do kit).
import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import { Activity, Eye, FileCheck2, FilePen } from "lucide-react";
import { getAll } from "@/lib/firebase/gen";
import { JANELA_ATIVO_MS } from "@/lib/audiencia";
import { PERMISSAO_PAINEL } from "@/lib/admin/nucleo";
import { pode } from "@/lib/admin/sessao";
import { useAdmin } from "./AdminShell";

/** Conteúdo do site: coleção, rótulo, tela do /admin e o que conta como "no ar". */
export const CONTEUDO_SITE = [
  { colecao: "paginas_site", rotulo: "Páginas", href: "/admin/paginas", noAr: (x: any) => ["publicado", "Publicado", "ativo"].includes(x.status) },
  { colecao: "perguntas_frequentes", rotulo: "Perguntas frequentes", href: "/admin/faq", noAr: (x: any) => ["publicado", "Publicado", "ativo"].includes(x.status) },
  { colecao: "avisos_site", rotulo: "Avisos", href: "/admin/avisos", noAr: (x: any) => !x.status || x.status === "ativo" },
  { colecao: "leads_site", rotulo: "Interessados (novos)", href: "/admin/interessados", noAr: (x: any) => !x.status || x.status === "novo" },
];

/** Ouve várias coleções e devolve os documentos de cada uma. */
export function useColecoes(colecoes: string[]) {
  const [dados, setDados] = useState<Record<string, any[]>>({});
  useEffect(() => {
    try {
      const subs = colecoes.map((c) => getAll(c, (docs) => setDados((d) => ({ ...d, [c]: docs }))));
      return () => subs.forEach((u) => u());
    } catch {
      return undefined;
    }
  }, [colecoes.join(",")]); // eslint-disable-line react-hooks/exhaustive-deps
  return dados;
}

/** O site grava por hora em UTC (chave AAAA-MM-DD_HH). */
export const instanteDe = (c: any) => {
  const [data, hora] = String(c.id || "").split("_");
  const t = Date.parse(`${data}T${hora}:00:00Z`);
  return Number.isNaN(t) ? null : t;
};

/** Soma dos contadores de audiência num período (ms antes de agora) e os acessos por hora do dia. */
export function somarAudiencia(contadores: any[], agora: number, janelaMs: number) {
  const porHora = new Array(24).fill(0);
  let acessos = 0, iniciadas = 0, concluidas = 0;
  for (const c of contadores) {
    const t = instanteDe(c);
    if (t === null || agora - t > janelaMs) continue;
    acessos += c.acessos || 0;
    iniciadas += c.denunciasIniciadas || 0;
    concluidas += c.denunciasConcluidas || 0;
    porHora[new Date(t).getHours()] += c.acessos || 0;
  }
  return { acessos, iniciadas, concluidas, porHora };
}

function Conteudo() {
  const d = useColecoes(["audienciaSessoes", "audienciaContadores", ...CONTEUDO_SITE.map((c) => c.colecao)]);
  const [agora, setAgora] = useState(() => Date.now());
  useEffect(() => { const t = setInterval(() => setAgora(Date.now()), 10_000); return () => clearInterval(t); }, []);

  const ativos = (d.audienciaSessoes ?? []).filter((s) => typeof s.ultimoPing === "number" && agora - s.ultimoPing < JANELA_ATIVO_MS).length;
  const dia = useMemo(() => somarAudiencia(d.audienciaContadores ?? [], agora, 24 * 3600_000), [d.audienciaContadores, agora]);
  const maxHora = Math.max(1, ...dia.porHora);
  const taxa = dia.iniciadas ? Math.round((dia.concluidas / dia.iniciadas) * 100) : null;

  return (
    <>
      <div className="kpis">
        <div className="card kpi"><span className="icon-circ verde"><Activity size={22} /></span><div><strong>{ativos}</strong><span>Visitantes agora (último minuto)</span></div></div>
        <div className="card kpi"><span className="icon-circ azul"><Eye size={22} /></span><div><strong>{dia.acessos}</strong><span>Páginas vistas em 24 h</span></div></div>
        <div className="card kpi"><span className="icon-circ laranja"><FilePen size={22} /></span><div><strong>{dia.iniciadas}</strong><span>Pet Denúncia: iniciadas em 24 h</span></div></div>
        <div className="card kpi"><span className="icon-circ roxo"><FileCheck2 size={22} /></span><div><strong>{dia.concluidas}</strong><span>{taxa === null ? "Pet Denúncia: registradas" : `Registradas (${taxa}% das iniciadas)`}</span></div></div>
      </div>
      <div className="adm-duas">
        <div className="card">
          <h3>Acessos por hora (últimas 24 h)</h3>
          <div className="horas" aria-label="Gráfico de acessos por hora">
            {dia.porHora.map((n, h) => <div key={h} style={{ height: `${(n / maxHora) * 100}%` }} title={`${h}h: ${n} acesso(s)`} />)}
          </div>
          <div className="horas-rotulos">{dia.porHora.map((_, h) => <span key={h}>{h % 3 === 0 ? `${h}h` : ""}</span>)}</div>
        </div>
        <div className="card">
          <h3>Conteúdo do site</h3>
          <div className="barras">
            {CONTEUDO_SITE.map((c) => {
              const docs = d[c.colecao] ?? [];
              const noAr = docs.filter(c.noAr).length;
              return (
                <Link key={c.colecao} href={c.href} className="barra-linha">
                  <span>{c.rotulo}</span>
                  <span className="barra-trilho"><span className="barra-cheia" style={{ display: "block", width: `${docs.length ? (noAr / docs.length) * 100 : 0}%` }} /></span>
                  <b>{noAr}/{docs.length}</b>
                </Link>
              );
            })}
          </div>
          <p className="texto-mut" style={{ fontSize: 12.5, margin: "12px 0 0" }}>No ar (ou novos, nos interessados) / total cadastrado.</p>
        </div>
      </div>
    </>
  );
}

/** Topo do Painel do kit: audiência e conteúdo (só com a permissão do Painel). */
export function PainelAudiencia() {
  const { sessao } = useAdmin();
  return pode(sessao, PERMISSAO_PAINEL) ? <Conteudo /> : null;
}
