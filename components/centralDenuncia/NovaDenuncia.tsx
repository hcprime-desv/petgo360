"use client";
// GERADO por "npm run sync:app" no painel PetGo360 a partir de packages/components/src/petDenuncia/NovaDenuncia.tsx (core360) — NÃO EDITAR AQUI.
// NOVA DENÚNCIA PELA CENTRAL (dono, 23/11/2026): a denúncia que chega por LIGAÇÃO (o protocolo abre NA HORA em que a ligação é
// atendida — o atendente já informa o número à pessoa — e o fato é registrado durante a conversa), presencial, ofício, e-mail ou
// recebida NO PRIVADO (ONG/protetor que recebeu por mensagem e repassa pela central do site). Mesmas exigências da denúncia do
// cidadão (tipo, estado, município, local, relato) e o denunciante continua ANÔNIMO (nada de nome ou telefone).
import React, { useState } from "react";
import type { FonteCentral } from "./fonte";
import {
  CANAIS_REGISTRO, COLECOES_DENUNCIA, ESPECIES_DENUNCIA, FREQUENCIAS_DENUNCIA, LOCAIS_DENUNCIA, ROTULOS_CANAL, TIPOS_MAUS_TRATOS, UFS,
  completarRegistroDenuncia, planejarAberturaDenuncia, type CanalRegistro,
} from "@/lib/compartilhado/denunciaPet";

/** Abre o protocolo (denúncia "em_registro") e devolve o id e o número. */
export async function abrirRegistroDenuncia(fonte: FonteCentral, canal: CanalRegistro): Promise<{ id: string; protocolo: string; canal: CanalRegistro; recebida_em: number; registrada_por: string; pucs: string[] }> {
  const bytes = new Uint8Array(6);
  (globalThis.crypto ?? (window as any).crypto).getRandomValues(bytes);
  const dados = planejarAberturaDenuncia({ canal, bytes, registradaPor: fonte.usuario.nome, idPuc: fonte.puc ? String(fonte.puc.id) : null });
  const id = await fonte.adicionar(COLECOES_DENUNCIA.denuncias, dados);
  fonte.auditar?.(`Denúncia ${dados.protocolo}: protocolo aberto (${ROTULOS_CANAL[canal]})`, { id });
  return { id, protocolo: dados.protocolo, canal, recebida_em: dados.recebida_em, registrada_por: dados.registrada_por, pucs: dados.pucs };
}

type Aberta = Awaited<ReturnType<typeof abrirRegistroDenuncia>>;
type Ligacao = { emChamada: boolean; duracao?: number; numero?: string; desligar?: () => void };
const mmss = (s = 0) => `${String(Math.floor(s / 60)).padStart(2, "0")}:${String(s % 60).padStart(2, "0")}`;

export function NovaDenuncia({ fonte, aberta, ufPadrao = "", municipioPadrao = "", ligacao, aoFechar }: {
  fonte: FonteCentral; aberta: Aberta; ufPadrao?: string; municipioPadrao?: string; ligacao?: Ligacao | null; aoFechar: (msg?: string, idDenuncia?: string) => void;
}) {
  const [f, setF] = useState({ tipo: "", especie: "cao", especie_outra: "", quantidade: "", uf: ufPadrao, municipio: municipioPadrao, bairro: "", endereco: "", referencia: "", local: "privado", frequencia: "agora", responsavel: "", descricao: "" });
  const [erro, setErro] = useState("");
  const [gravando, setGravando] = useState(false);
  const campo = (k: keyof typeof f) => ({ className: "cdp-input", value: f[k], onChange: (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => setF({ ...f, [k]: e.target.value }) });

  const registrar = async () => {
    setErro(""); setGravando(true);
    try {
      const dados = completarRegistroDenuncia(aberta, f);
      await fonte.atualizar(COLECOES_DENUNCIA.denuncias, aberta.id, dados);
      fonte.auditar?.(`Denúncia ${aberta.protocolo}: registrada pela central (${ROTULOS_CANAL[aberta.canal]})`, { id: aberta.id });
      aoFechar(`Denúncia ${aberta.protocolo} registrada.`, aberta.id);
    } catch (e: any) { setErro(e?.message || String(e)); setGravando(false); }
  };
  const cancelar = async () => {
    if (!window.confirm(`Cancelar o protocolo ${aberta.protocolo}? Use quando a ligação não era uma denúncia (engano, informação, trote).`)) return;
    await fonte.atualizar(COLECOES_DENUNCIA.denuncias, aberta.id, { status: "cancelada", encerrada_em: Date.now(), observacoes_central: "Protocolo aberto e cancelado: não era denúncia." });
    fonte.auditar?.(`Denúncia ${aberta.protocolo}: protocolo cancelado`, { id: aberta.id });
    aoFechar(`Protocolo ${aberta.protocolo} cancelado.`);
  };

  return (
    <div className="cdp-modal">
      <div className="cdp-card cdp-modal-caixa" style={{ width: 760 }}>
        <div className="cdp-linha">
          <h2>Nova denúncia · {ROTULOS_CANAL[aberta.canal]}</h2>
          {ligacao?.emChamada ? <span className="cdp-pill" style={{ background: "#06B19722", color: "#06B197" }}>📞 Em ligação {mmss(ligacao.duracao)}</span> : null}
        </div>
        <div className="cdp-protocolo" style={{ margin: "8px 0 12px", padding: "10px 14px", borderRadius: 12, background: "#6B46C122", border: "1px solid #6B46C155" }}>
          <div className="cdp-sub">Protocolo — informe à pessoa{aberta.canal === "telefone" ? " agora, durante a ligação" : ""}</div>
          <div style={{ fontSize: 26, fontWeight: 800, letterSpacing: ".04em" }}>{aberta.protocolo}</div>
          <div className="cdp-sub">Com ele a pessoa acompanha e conversa com a central pelo app, pelo site ou pelo WhatsApp — sem se identificar.</div>
        </div>
        <div className="cdp-modal-lista">
          <div className="cdp-form">
            <label className="cdp-campo largo">Tipo de maus-tratos *<select {...campo("tipo")}><option value="">Escolha…</option>{TIPOS_MAUS_TRATOS.map((t) => <option key={t.valor} value={t.valor}>{t.rotulo}</option>)}</select></label>
            <label className="cdp-campo">Animal<select {...campo("especie")}>{ESPECIES_DENUNCIA.map((t) => <option key={t.valor} value={t.valor}>{t.rotulo}</option>)}</select></label>
            {f.especie === "outro" ? <label className="cdp-campo">Qual animal?<input {...campo("especie_outra")} /></label> : <label className="cdp-campo">Quantos?<input {...campo("quantidade")} placeholder="Ex.: 2" /></label>}
            <label className="cdp-campo">Quando<select {...campo("frequencia")}>{FREQUENCIAS_DENUNCIA.map((t) => <option key={t.valor} value={t.valor}>{t.rotulo}</option>)}</select></label>
            <label className="cdp-campo">Local<select {...campo("local")}>{LOCAIS_DENUNCIA.map((t) => <option key={t.valor} value={t.valor}>{t.rotulo}</option>)}</select></label>
            <label className="cdp-campo">Estado *<select {...campo("uf")}><option value="">UF…</option>{UFS.map(([s, n]) => <option key={s} value={s}>{s} — {n}</option>)}</select></label>
            <label className="cdp-campo">Município *<input {...campo("municipio")} /></label>
            <label className="cdp-campo">Bairro<input {...campo("bairro")} /></label>
            <label className="cdp-campo">Ponto de referência<input {...campo("referencia")} /></label>
            <label className="cdp-campo largo">Endereço *<input {...campo("endereco")} placeholder="Rua, número" /></label>
            <label className="cdp-campo largo">O que está acontecendo? *<textarea rows={4} {...campo("descricao")} placeholder="Como o animal está, o que a pessoa viu, desde quando…" /></label>
            <label className="cdp-campo largo">Responsável (se souber)<input {...campo("responsavel")} placeholder="Nome, aparência, onde mora" /></label>
          </div>
          <p className="cdp-sub" style={{ marginTop: 8 }}>🔒 Não registre o nome nem o telefone de quem denuncia — a denúncia é anônima.</p>
        </div>
        {erro ? <div className="cdp-erro">{erro}</div> : null}
        <div className="cdp-linha" style={{ marginTop: 12, justifyContent: "flex-end", gap: 8, flexWrap: "wrap" }}>
          {ligacao?.emChamada && ligacao.desligar ? <button className="cdp-btn" onClick={ligacao.desligar}>📵 Encerrar ligação</button> : null}
          <button className="cdp-btn" onClick={() => void cancelar()}>Não era denúncia</button>
          <button className="cdp-btn cdp-btn-p" disabled={gravando} onClick={() => void registrar()}>✔ Registrar denúncia</button>
        </div>
      </div>
    </div>
  );
}

export { CANAIS_REGISTRO };
