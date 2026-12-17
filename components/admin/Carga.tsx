"use client";

// /admin → Carga de dados de teste do site PetGo360 (como a do Portal 181): páginas, perguntas frequentes, avisos e interessados
// de EXEMPLO, tudo marcado `_cargaTeste: true` e com "(teste)" no nome — "Apagar dados de teste" tira só esses, nunca o conteúdo
// de verdade. Os termos de uso e a política de privacidade NÃO entram (são textos legais reais). Arquivo DO SITE.
import { useState } from "react";
import { Play, Trash2 } from "lucide-react";
import { alterar, criar, excluir, lerTodos } from "@/lib/admin/banco";
import { registrarAuditoria } from "@/lib/admin/sessao";
import { PERMISSOES_SITE } from "@/lib/admin/site";
import { Protegido, useAdmin, useTituloAdmin } from "./AdminShell";

const COLECOES = ["paginas_site", "perguntas_frequentes", "avisos_site", "leads_site"];
const DIA = 86400_000;

async function executarCarga(log: (m: string) => void) {
  const lote = async (colecao: string, rotulo: string, itens: Record<string, any>[]) => {
    for (const i of itens) {
      const id = await criar(colecao, { ...i, _cargaTeste: true });
      if (i.created_at) await alterar(colecao, id, { created_at: i.created_at }); // datas espalhadas (o criar grava "agora")
    }
    log(`✅ ${itens.length} ${rotulo}`);
  };
  const agora = Date.now();
  await lote("paginas_site", "páginas", [
    { titulo: "Sobre o PetGo360 (teste)", slug: "sobre-teste", status: "publicado", ordem: 10, chamada: "Quem somos", resumo: "O gestor da vida do seu pet — e um lado solidário aberto a todos.",
      conteudo: "## O que é\n\nO PetGo360 reúne a carteira de vacinação, remédios, agenda, peso e o passaporte do pet num lugar só.\n\n## Para todos\n\nPets perdidos e encontrados, Guia Pet e a Pet Denúncia são gratuitos." },
    { titulo: "Semana da vacinação (teste)", slug: "campanha-vacinacao-teste", status: "rascunho", ordem: 20, chamada: "Campanha", resumo: "Exemplo de página de CAMPANHA: marque “Campanha” e o período para ela abrir o site.",
      campanha: false, campanha_de: agora, campanha_ate: agora + 7 * DIA,
      conteudo: "## Vacina em dia\n\nLeve o QR do app à clínica e saia com a vacina **validada pelo veterinário**." },
  ]);
  await lote("perguntas_frequentes", "perguntas frequentes", [
    { pergunta: "O app é grátis? (teste)", resposta: "Sim: 1 pet com as vacinas é grátis. Backup, mais pets e outros recursos são módulos.", categoria: "Tutor", status: "publicado", ordem: 1 },
    { pergunta: "Como o veterinário abre a carteira? (teste)", resposta: "Pelo QR Code do app: abre no celular dele, sem baixar nada, por 10 minutos.", categoria: "Veterinário", status: "publicado", ordem: 2 },
    { pergunta: "Quem denuncia é identificado? (teste)", resposta: "Não. A Pet Denúncia não guarda quem denunciou — só o protocolo para acompanhar.", categoria: "Pet Denúncia", status: "publicado", ordem: 3 },
    { pergunta: "Perdi o celular. Perco os dados? (teste)", resposta: "Com o Backup na nuvem, não: no celular novo a carteira volta.", categoria: "Tutor", status: "publicado", ordem: 4 },
  ]);
  await lote("avisos_site", "avisos", [
    { titulo: "Aviso de exemplo (teste)", tipo: "faixa", status: "ativo", ordem: 1, inicio_em: agora, fim_em: agora + 3 * DIA, mensagem: "Campanha de vacinação: leve o QR do app à clínica.", link_texto: "Saiba mais", link_url: "/#como-funciona" },
    { titulo: "Janela de exemplo (teste)", tipo: "modal", status: "inativo", ordem: 2, mensagem: "Exemplo de **janela (pop-up)** — fica inativo; ative para ver no site.", link_texto: "Baixar o app", link_url: "/#baixar" },
  ]);
  await lote("leads_site", "interessados", [
    { tipo: "veterinario", nome: "Clínica Patas Felizes (teste)", email: "clinica@exemplo.teste", telefone: "92999990001", organizacao: "Clínica Patas Felizes", assunto: "Sou veterinário / clínica", mensagem: "Quero validar vacinas pelo QR.", status: "novo", aceite_lgpd: true, origem: "/#contato", created_at: agora - 1 * DIA },
    { tipo: "parceria", nome: "Pet Shop Amigo Fiel (teste)", email: "petshop@exemplo.teste", telefone: "92999990002", organizacao: "Amigo Fiel", assunto: "Quero ser parceiro", mensagem: "Quero oferecer cupons no Clube PetGo.", status: "em_contato", aceite_lgpd: true, origem: "/#contato", created_at: agora - 6 * DIA },
    { tipo: "suporte", nome: "Maria Tutora (teste)", email: "maria@exemplo.teste", assunto: "Suporte", mensagem: "Não recebi o aviso da vacina.", status: "concluido", aceite_lgpd: true, origem: "/#contato", created_at: agora - 20 * DIA },
    { tipo: "contato", nome: "João Tutor (teste)", email: "joao@exemplo.teste", assunto: "Dúvida sobre o app", mensagem: "O app funciona para gatos?", status: "novo", aceite_lgpd: true, origem: "/#contato", created_at: agora - 40 * DIA },
  ]);
}

async function apagarCarga(log: (m: string) => void) {
  for (const c of COLECOES) {
    const docs = (await lerTodos(c)).filter((x) => x._cargaTeste === true);
    for (const x of docs) await excluir(c, String(x.id));
    log(`🗑️ ${docs.length} em ${c}`);
  }
}

function Tela() {
  const { sessao, avisar } = useAdmin();
  const [rodando, setRodando] = useState<"" | "carga" | "apagar">("");
  const [logs, setLogs] = useState<string[]>([]);
  const log = (m: string) => setLogs((l) => [...l, m]);
  const rodar = async (tipo: "carga" | "apagar") => {
    if (tipo === "apagar" && !confirm("Apagar TODOS os registros marcados como teste? O conteúdo de verdade não é tocado.")) return;
    setRodando(tipo); setLogs([]);
    try {
      if (tipo === "carga") await executarCarga(log); else await apagarCarga(log);
      log(tipo === "carga" ? "🎉 Carga concluída." : "🎉 Dados de teste apagados.");
      registrarAuditoria(sessao, { colecao: "_cargaTeste", id_registro: "petgo", acao: "outro", descricao: tipo === "carga" ? "Carga de dados de teste executada" : "Dados de teste apagados" });
      avisar(tipo === "carga" ? "Carga de teste concluída." : "Dados de teste apagados.");
    } catch (e) {
      console.error(e);
      log("❌ Falhou — veja o console do navegador.");
      avisar("A operação falhou.", true);
    } finally {
      setRodando("");
    }
  };
  return (
    <div className="card" style={{ maxWidth: 820 }}>
      <h3>Dados de exemplo para conhecer o site</h3>
      <p className="texto-mut">Cria páginas (uma de campanha, em rascunho), perguntas frequentes, dois avisos e quatro interessados, todos com “(teste)” no nome e dados fictícios. Os termos de uso e a política de privacidade não são tocados. Use só em ambiente de demonstração.</p>
      <div className="botoes" style={{ marginTop: 14 }}>
        <button type="button" className="btn btn-primary" disabled={!!rodando} onClick={() => rodar("carga")}><Play size={16} /> {rodando === "carga" ? "Gravando..." : "Processar carga de teste"}</button>
        <button type="button" className="btn btn-outline" disabled={!!rodando} onClick={() => rodar("apagar")}><Trash2 size={16} /> {rodando === "apagar" ? "Apagando..." : "Apagar dados de teste"}</button>
      </div>
      {logs.length > 0 && <div className="adm-log">{logs.join("\n")}</div>}
    </div>
  );
}

export default function Carga() {
  useTituloAdmin("Carga de dados de teste");
  return <Protegido permissao={PERMISSOES_SITE.carga}><Tela /></Protegido>;
}
