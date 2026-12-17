"use client";

// Relatórios do /admin do PetGo360 (só leitura, como os do Portal 181): audiência do site em 7 e 30 dias (páginas vistas e o funil
// da Pet Denúncia — só contagens), o conteúdo por cadastro (no ar × fora) e os interessados do formulário de contato por tipo,
// situação e mês. Arquivo DO SITE (não é do kit).
import { useEffect, useMemo, useState } from "react";
import { PERMISSOES_SITE } from "@/lib/admin/site";
import { CONTEUDO_SITE, somarAudiencia, useColecoes } from "./PainelPetgo";
import { Protegido, useTituloAdmin } from "./AdminShell";

const TIPOS: Record<string, string> = { contato: "Contato", veterinario: "Veterinário / clínica", parceria: "Parceria", suporte: "Suporte do app" };
const SITUACOES: Record<string, string> = { novo: "Novo", em_contato: "Em contato", concluido: "Concluído", descartado: "Descartado" };

function Barras({ titulo, itens, vazio = "Nenhum registro." }: { titulo: string; itens: [string, number][]; vazio?: string }) {
  const max = Math.max(1, ...itens.map(([, n]) => n));
  return (
    <div className="card">
      <h3>{titulo}</h3>
      {itens.length === 0 ? <p className="texto-mut">{vazio}</p> : (
        <div className="barras">
          {itens.map(([rotulo, n]) => (
            <div key={rotulo} className="barra-linha">
              <span>{rotulo}</span>
              <span className="barra-trilho"><span className="barra-cheia" style={{ display: "block", width: `${(n / max) * 100}%` }} /></span>
              <b>{n}</b>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

const contar = (lista: string[]) => {
  const m = new Map<string, number>();
  lista.forEach((k) => m.set(k, (m.get(k) ?? 0) + 1));
  return [...m.entries()].sort((a, b) => b[1] - a[1]);
};
const mesDe = (ms: number) => { const d = new Date(ms); return `${String(d.getMonth() + 1).padStart(2, "0")}/${d.getFullYear()}`; };

function Conteudo() {
  const d = useColecoes(["audienciaContadores", ...CONTEUDO_SITE.map((c) => c.colecao)]);
  const [agora, setAgora] = useState(() => Date.now());
  useEffect(() => { const t = setInterval(() => setAgora(Date.now()), 60_000); return () => clearInterval(t); }, []);
  const periodos = useMemo(() => [
    { rotulo: "Últimas 24 horas", ...somarAudiencia(d.audienciaContadores ?? [], agora, 24 * 3600_000) },
    { rotulo: "Últimos 7 dias", ...somarAudiencia(d.audienciaContadores ?? [], agora, 7 * 86400_000) },
    { rotulo: "Últimos 30 dias", ...somarAudiencia(d.audienciaContadores ?? [], agora, 30 * 86400_000) },
  ], [d.audienciaContadores, agora]);
  const leads = d.leads_site ?? [];
  const porMes = contar(leads.filter((l) => Number(l.created_at)).sort((a, b) => Number(b.created_at) - Number(a.created_at)).map((l) => mesDe(Number(l.created_at))))
    .sort((a, b) => b[0].split("/").reverse().join("").localeCompare(a[0].split("/").reverse().join(""))).slice(0, 12);
  return (
    <>
      <div className="card adm-tabela-caixa" style={{ padding: 0 }}>
        <table className="adm-tabela">
          <thead><tr><th>Audiência do site</th><th>Páginas vistas</th><th>Pet Denúncia iniciadas</th><th>Registradas</th><th>Conclusão</th></tr></thead>
          <tbody>
            {periodos.map((p) => (
              <tr key={p.rotulo}><td>{p.rotulo}</td><td>{p.acessos}</td><td>{p.iniciadas}</td><td>{p.concluidas}</td><td>{p.iniciadas ? `${Math.round((p.concluidas / p.iniciadas) * 100)}%` : "—"}</td></tr>
            ))}
          </tbody>
        </table>
      </div>
      <div className="card adm-tabela-caixa" style={{ padding: 0 }}>
        <table className="adm-tabela">
          <thead><tr><th>Conteúdo</th><th>Total</th><th>No ar / novos</th><th>Fora do ar / tratados</th></tr></thead>
          <tbody>
            {CONTEUDO_SITE.map((c) => {
              const docs = d[c.colecao] ?? [];
              const n = docs.filter(c.noAr).length;
              return <tr key={c.colecao}><td>{c.rotulo.replace(" (novos)", "")}</td><td>{docs.length}</td><td>{n}</td><td>{docs.length - n}</td></tr>;
            })}
          </tbody>
        </table>
      </div>
      <div className="adm-duas">
        <Barras titulo="Interessados por tipo" itens={contar(leads.map((l) => TIPOS[l.tipo] ?? "Contato"))} />
        <Barras titulo="Interessados por situação" itens={contar(leads.map((l) => SITUACOES[l.status] ?? "Novo"))} />
      </div>
      <div className="adm-duas">
        <Barras titulo="Interessados por mês" itens={porMes} />
        <Barras titulo="Perguntas frequentes por categoria" itens={contar((d.perguntas_frequentes ?? []).map((p) => p.categoria || "Sem categoria"))} />
      </div>
    </>
  );
}

export default function Relatorios() {
  useTituloAdmin("Relatórios");
  return <Protegido permissao={PERMISSOES_SITE.relatorios}><Conteudo /></Protegido>;
}
