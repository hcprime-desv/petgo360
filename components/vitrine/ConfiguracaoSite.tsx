"use client";
// CÓPIA gerada por scripts/copiar-vitrine-site.py — NÃO edite aqui: altere em packages/layout/src/sites/vitrine e copie de novo.
// VITRINE — /admin → CONFIGURAÇÃO DO SITE EM ABAS (dono, 02/12/2026 no Portal 181; 03/12/2026: padrão de TODOS os sites).
// As abas e os campos vêm do site: o cadastro "configuracao" (lib/admin/site.tsx, `tela: ConfiguracaoSite`) dá os CAMPOS e
// lib/admin/configSite.ts (CONFIG_SITE) diz em que aba cada um fica, as páginas fixas e onde gravar. Abas especiais: Página
// inicial (textos do topo em PT · EN · ES + fundo), Páginas (uma sub-aba por página: textos + fundo do cabeçalho) e Menu do
// site (página de abertura; campanhas ficam no cadastro de cada página). Um "Salvar" grava todas as abas. "Restaurar o modelo
// padrão" volta a aparência ao padrão (layout, visual, fontes, fundos, cabeçalhos, menu, abertura) — dono, 17/12/2026.
// Cópia do kit (packages/layout/src/sites/vitrine) — copiar-vitrine-site.py.
import { useEffect, useState } from "react";
import { ArrowDown, ArrowUp, RotateCcw, Save } from "lucide-react";
import { alterar, criar, lerDoc, lerTodos } from "@/lib/admin/banco";
import { registrarAuditoria } from "@/lib/admin/sessao";
import type { Cadastro, Campo, Fundo } from "@/lib/admin/tipos";
import { CampoForm, CampoFundo, validar, valoresIniciais } from "@/components/admin/Campos";
import { Protegido, useAdmin, useTituloAdmin } from "@/components/admin/AdminShell";
import { renovarSite } from "@/app/admin/acoes";
import { Bandeira } from "@/components/idioma/IdiomaSite";
import { IDIOMAS_VITRINE, type AbaConfig, type Idioma, type PaginaFixa, type PaginasFixas, type TextosCabecalho } from "@/lib/vitrine/vitrine";
import { CONFIG_SITE } from "@/lib/admin/configSite";
import { gravarConfigModelos } from "@/lib/configModelos";

const CAMPOS_TEXTO: { id: keyof TextosCabecalho; rotulo: string }[] = [
  { id: "chamada", rotulo: "Chamada (texto pequeno acima do título)" }, { id: "titulo", rotulo: "Título" }, { id: "resumo", rotulo: "Resumo (abaixo do título)" },
];

function EditorTextos({ secao, valor, mudar, comFundo }: { secao: string; valor: PaginaFixa; mudar: (v: PaginaFixa) => void; comFundo: boolean }) {
  const [idioma, setIdioma] = useState<Idioma>("pt");
  const info = CONFIG_SITE.paginasFixas.find((p) => p.id === secao);
  const padrao = secao === "inicio" ? CONFIG_SITE.textosHome : info?.padrao;
  const campos = CAMPOS_TEXTO.filter((c) => c.id !== "titulo" || info?.titulo !== false);
  const setTexto = (campo: keyof TextosCabecalho, t: string) => mudar({ ...valor, [idioma]: { ...valor[idioma], [campo]: t } });
  return (
    <div style={{ display: "grid", gap: 14 }}>
      <div>
        <div className="adm-abas sub" role="tablist" aria-label="Idioma dos textos">
          {IDIOMAS_VITRINE.map((i) => (
            <button key={i.id} type="button" role="tab" aria-selected={idioma === i.id} onClick={() => setIdioma(i.id)}><Bandeira idioma={i.id} /> {i.nome}</button>
          ))}
        </div>
        <div className="grade-form" style={{ marginTop: 12 }}>
          {campos.map((c) => (
            <div key={c.id} className={`campo${c.id === "resumo" ? " dois" : ""}`}>
              <label>{c.rotulo}</label>
              <input type="text" value={valor[idioma]?.[c.id] || ""} placeholder={(idioma === "pt" && padrao?.[c.id]) || "(padrão)"} onChange={(e) => setTexto(c.id, e.target.value)} />
            </div>
          ))}
        </div>
        <p className="texto-mut" style={{ marginTop: 6 }}>
          Em branco = o texto padrão{idioma !== "pt" ? " (traduzido automaticamente na tela)" : ""}.
          {info?.titulo === false ? " O título vem do próprio conteúdo." : ""}
          {secao === "inicio" ? " No título, o trecho entre *asteriscos* sai em destaque; vale em todos os layouts." : ""}
        </p>
      </div>
      {comFundo && <CampoFundo rotulo="Fundo do cabeçalho" valor={valor.fundo ?? { tipo: "padrao" }} mudar={(f: Fundo) => mudar({ ...valor, fundo: f })}
        padraoUrl={info?.imagem ?? null} dica={secao === "paginas" ? "Vale para as páginas que não escolheram um fundo próprio no cadastro delas." : undefined} />}
    </div>
  );
}

function PaginaAbertura({ valor, mudar }: { valor: string; mudar: (v: string) => void }) {
  const [dinamicas, setDinamicas] = useState<{ caminho: string; nome: string }[]>([]);
  const d = CONFIG_SITE.dinamicas;
  useEffect(() => {
    if (!d) return;
    lerTodos(d.colecao).then((l) => setDinamicas(l.filter((p) => d.publicada(p) && p.slug)
      .map((p) => ({ caminho: d.caminho(p.slug), nome: `Página: ${p[d.titulo] || p.slug}` })).sort((a, b) => a.nome.localeCompare(b.nome)))).catch(() => {});
  }, [d]);
  const conhecida = [...CONFIG_SITE.paginasAbertura, ...dinamicas].some((p) => p.caminho === valor);
  return (
    <div style={{ marginTop: 22, maxWidth: 560 }}>
      <h3 style={{ margin: "0 0 4px" }}>Página de abertura do site</h3>
      <p className="texto-mut" style={{ margin: "0 0 10px" }}>A página que abre quando alguém entra no endereço do site. A prévia dos layouts (Modelos e fontes) continua mostrando a página inicial do layout.</p>
      <div className="campo">
        <select value={valor} onChange={(e) => mudar(e.target.value)} aria-label="Página de abertura do site">
          <option value="">Início (a página inicial do layout)</option>
          {CONFIG_SITE.paginasAbertura.map((p) => <option key={p.caminho} value={p.caminho}>{p.nome}</option>)}
          {dinamicas.length > 0 && <optgroup label="Páginas criadas em Páginas">{dinamicas.map((p) => <option key={p.caminho} value={p.caminho}>{p.nome}</option>)}</optgroup>}
          {!conhecida && valor && <option value={valor}>{valor} (página não encontrada)</option>}
        </select>
      </div>
      <p className="texto-mut" style={{ marginTop: 6 }}>
        CAMPANHAS (ex.: Black Friday, Carnaval): marque “Campanha” no cadastro da página, com o período de apresentação — enquanto
        estiver no período ela abre o site; quando acaba, volta sozinho para esta página de abertura.
      </p>
    </div>
  );
}

/** Itens do menu (coleção do site): mostrar/esconder e a ORDEM por setas. Grava junto com o "Salvar". */
const LOCAL: Record<string, string> = { menu: "no topo", rodape: "no rodapé", ambos: "no topo e no rodapé" };
type ItemOrdem = { id: string; nome: string; grupo: string; local: string; ligado: boolean; original: any };
function ItensMenu({ itens, mudar }: { itens: ItemOrdem[]; mudar: (l: ItemOrdem[]) => void }) {
  const m = CONFIG_SITE.menu;
  const mover = (i: number, d: number) => { const o = [...itens]; const j = i + d; if (j < 0 || j >= o.length) return; [o[i], o[j]] = [o[j], o[i]]; mudar(o); };
  const ligar = (i: number, v: boolean) => mudar(itens.map((x, k) => (k === i ? { ...x, ligado: v } : x)));
  return (
    <div style={{ marginTop: 6 }}>
      <h3 style={{ margin: "0 0 4px" }}>Itens do menu e ordem</h3>
      <p className="texto-mut" style={{ margin: "0 0 10px" }}>
        Desmarque para esconder do site; use as setas para mudar a posição (vale no topo, no rodapé e na navegação dos layouts).
        {m?.editar ? <> Textos, destinos e submenus: <a href={m.editar}>Menu e rodapé</a>.</> : null}
      </p>
      {itens.length === 0 ? <p className="texto-mut">Nenhum item cadastrado.</p> : (
        <ol className="adm-ordem">
          {itens.map((x, i) => (
            <li key={x.id} className={x.ligado ? "" : "desligado"}>
              <span className="adm-ordem-n">{i + 1}</span>
              <input type="checkbox" checked={x.ligado} onChange={(e) => ligar(i, e.target.checked)} aria-label={`Mostrar ${x.nome}`} />
              <span className="adm-ordem-nome">{x.nome}{x.grupo && <small> · submenu {x.grupo}</small>}{x.local && <small> · {LOCAL[x.local] ?? x.local}</small>}{!x.ligado && <small> · escondido</small>}</span>
              <button type="button" onClick={() => mover(i, -1)} disabled={i === 0} aria-label={`Subir ${x.nome}`}><ArrowUp size={16} /></button>
              <button type="button" onClick={() => mover(i, 1)} disabled={i === itens.length - 1} aria-label={`Descer ${x.nome}`}><ArrowDown size={16} /></button>
            </li>
          ))}
        </ol>
      )}
    </div>
  );
}

function Formulario({ def }: { def: Cadastro }) {
  const { sessao, avisar } = useAdmin();
  const cfg = CONFIG_SITE;
  const [original, setOriginal] = useState<Record<string, any> | null | undefined>(undefined);
  const [v, setV] = useState<Record<string, any>>({});
  const [paginas, setPaginas] = useState<PaginasFixas>({});
  const [fundoTopo, setFundoTopo] = useState<Fundo>({ tipo: "padrao" });
  const [abertura, setAbertura] = useState("");
  const [itensMenu, setItensMenu] = useState<ItemOrdem[]>([]);
  const [aba, setAba] = useState(cfg.abas[0]?.id ?? "inicio");
  const [pagina, setPagina] = useState(cfg.paginasFixas[0]?.id ?? "");
  const [salvando, setSalvando] = useState(false);
  const [erro, setErro] = useState("");

  // campos do cadastro em alguma aba; o que sobrar vai para "Outros"
  const usados = new Set(cfg.abas.flatMap((a) => a.campos ?? []));
  const sobra = def.campos.filter((c) => !usados.has(c.nome));
  const abas: AbaConfig[] = [...cfg.abas, ...(sobra.length ? [{ id: "outros", nome: "Outros", campos: sobra.map((c) => c.nome) }] : [])];
  const camposDe = (a: AbaConfig): Campo[] => (a.campos ?? []).map((n) => def.campos.find((c) => c.nome === n)).filter(Boolean) as Campo[];

  useEffect(() => {
    const carregar = (doc: Record<string, any> | null) => {
      setOriginal(doc);
      setV(valoresIniciais(def.campos, doc));
      const pf = doc?.[cfg.campoPaginasFixas];
      setPaginas(pf && typeof pf === "object" ? pf : {});
      setFundoTopo(doc?.[cfg.campoFundoTopo]?.tipo ? doc[cfg.campoFundoTopo] : { tipo: "padrao" });
      setAbertura(String(doc?.[cfg.campoPaginaInicial] ?? ""));
      // menu FIXO no código: a ordem e a visibilidade gravadas no próprio registro
      const mf = cfg.menuFixo;
      if (mf) {
        const salvo = (Array.isArray(doc?.[mf.campo]) ? doc![mf.campo] : []) as { id: string; ligado?: boolean }[];
        const pos = new Map(salvo.map((x, i) => [x.id, i]));
        setItensMenu(mf.itens.map((x, i) => ({ x, k: pos.get(x.id) ?? salvo.length + i })).sort((a, b) => a.k - b.k)
          .map(({ x }) => ({ id: x.id, nome: x.rotulo, grupo: "", local: x.local ?? "", ligado: salvo.find((s) => s.id === x.id)?.ligado !== false, original: x })));
      }
    };
    (cfg.idDoc ? lerDoc(def.colecao, cfg.idDoc) : lerTodos(def.colecao).then((l) => l.find((x) => x.status === "ativo") ?? l[0] ?? null))
      .then(carregar).catch(() => carregar(null));
    const m = cfg.menu;
    if (m) lerTodos(m.colecao).then((l) => setItensMenu(l
      .sort((a, b) => (Number(a[m.ordem]) || 0) - (Number(b[m.ordem]) || 0))
      .map((d) => ({ id: String(d.id), nome: String(d[m.rotulo] ?? d.id), grupo: m.grupo ? String(d[m.grupo] ?? "") : "", local: m.local ? String(d[m.local] ?? "") : "", ligado: m.ligado(d), original: d })))).catch(() => {});
  }, [def, cfg]);

  const mudar = (nome: string) => (x: any) => setV((o) => ({ ...o, [nome]: x }));
  const salvar = async (e: React.FormEvent) => {
    e.preventDefault();
    setErro("");
    const dados = validar(def.campos, v);
    if (typeof dados === "string") return setErro(dados);
    const f = validar([{ nome: "fundo", rotulo: "Página inicial: fundo do topo", tipo: "fundo" }], { fundo: fundoTopo });
    if (typeof f === "string") { setAba("inicio"); return setErro(f); }
    const paginasFixas: PaginasFixas = {};
    for (const p of [...cfg.paginasFixas, { id: "inicio", nome: "Página inicial" }]) {
      const atual = paginas[p.id] || {};
      const limpo: PaginaFixa = {};
      if (p.id !== "inicio") {
        const g = validar([{ nome: "fundo", rotulo: `Páginas → ${p.nome}: fundo`, tipo: "fundo" }], { fundo: atual.fundo ?? { tipo: "padrao" } });
        if (typeof g === "string") { setAba("paginas"); setPagina(p.id); return setErro(g); }
        limpo.fundo = g.fundo;
      }
      for (const i of IDIOMAS_VITRINE) {
        const t = Object.fromEntries(Object.entries(atual[i.id] || {}).map(([k, x]) => [k, String(x ?? "").trim()]).filter(([, x]) => x));
        if (Object.keys(t).length) limpo[i.id] = t;
      }
      paginasFixas[p.id] = limpo;
    }
    const tudo: Record<string, any> = { ...dados, [cfg.campoPaginasFixas]: paginasFixas, [cfg.campoFundoTopo]: f.fundo, [cfg.campoPaginaInicial]: abertura };
    if (cfg.menuFixo) tudo[cfg.menuFixo.campo] = itensMenu.map((x) => ({ id: x.id, ligado: x.ligado }));
    setSalvando(true);
    try {
      let id = original?.id ? String(original.id) : cfg.idDoc;
      if (id && (original || cfg.idDoc)) await alterar(def.colecao, id, tudo);
      else id = await criar(def.colecao, { status: "ativo", ...tudo });
      // itens do menu: só os que mudaram de posição ou de visibilidade
      const m = cfg.menu;
      if (m) {
        const mudados = itensMenu.map((x, i) => ({ x, ordem: i + 1 })).filter(({ x, ordem }) => Number(x.original[m.ordem]) !== ordem || m.ligado(x.original) !== x.ligado);
        await Promise.all(mudados.map(({ x, ordem }) => alterar(m.colecao, x.id, { [m.ordem]: ordem, ...m.ligar(x.ligado) })));
        setItensMenu((l) => l.map((x, i) => ({ ...x, original: { ...x.original, [m.ordem]: i + 1, ...m.ligar(x.ligado) } })));
      }
      registrarAuditoria(sessao, { colecao: def.colecao, id_registro: String(id), acao: original ? "alteracao" : "criacao", descricao: "Configuração do site alterada no /admin", dados_anteriores: original ?? null, dados_novos: tudo });
      setOriginal({ ...(original ?? {}), id, ...tudo });
      avisar("Configuração salva. O site já mostra as mudanças.");
      renovarSite().catch(() => {});
    } catch {
      setErro("Não foi possível salvar. Confira a conexão e tente de novo.");
    } finally {
      setSalvando(false);
    }
  };

  // RESTAURAR O MODELO PADRÃO (dono, 17/12/2026): volta a APARÊNCIA do site ao padrão — layout, visual e fontes (Modelos e
  // fontes), fundo do topo, textos e fundos dos cabeçalhos, ordem/visibilidade do menu e a página de abertura. Identidade,
  // contatos, redes, SEO e chat NÃO mudam; o conteúdo (páginas, avisos...) também não.
  const restaurar = async () => {
    if (!confirm("Restaurar o modelo padrão do site?\n\nVoltam ao padrão: layout, visual e fontes, fundo do topo, textos e fundos dos cabeçalhos das páginas, menu do site e a página de abertura.\n\nNão mudam: identidade, contatos, redes, Google (SEO), chat e o conteúdo cadastrado.")) return;
    setErro(""); setSalvando(true);
    try {
      const padrao: Record<string, any> = { [cfg.campoPaginasFixas]: {}, [cfg.campoFundoTopo]: { tipo: "padrao" }, [cfg.campoPaginaInicial]: "" };
      if (cfg.menuFixo) padrao[cfg.menuFixo.campo] = [];
      let id = original?.id ? String(original.id) : cfg.idDoc;
      if (id && (original || cfg.idDoc)) await alterar(def.colecao, id, padrao);
      else id = await criar(def.colecao, { status: "ativo", ...padrao });
      // menu em coleção (Portal 181): todos os itens de volta à vista, na ordem em que estão
      const m = cfg.menu;
      if (m) await Promise.all(itensMenu.filter((x) => !x.ligado).map((x) => alterar(m.colecao, x.id, m.ligar(true))));
      await gravarConfigModelos({ layoutHome: "", visualSite: "", fonteSite: "" });
      registrarAuditoria(sessao, { colecao: def.colecao, id_registro: String(id), acao: "alteracao", descricao: "Modelo padrão do site restaurado no /admin", dados_anteriores: original ?? null, dados_novos: padrao });
      setOriginal({ ...(original ?? {}), id, ...padrao });
      setPaginas({}); setFundoTopo({ tipo: "padrao" }); setAbertura("");
      if (cfg.menuFixo) setItensMenu(cfg.menuFixo.itens.map((x) => ({ id: x.id, nome: x.rotulo, grupo: "", local: x.local ?? "", ligado: true, original: x })));
      else setItensMenu((l) => l.map((x) => ({ ...x, ligado: true })));
      avisar("Modelo padrão restaurado. O site já mostra o padrão.");
      renovarSite().catch(() => {});
    } catch {
      setErro("Não foi possível restaurar. Confira a conexão e tente de novo.");
    } finally {
      setSalvando(false);
    }
  };

  if (original === undefined) return <div className="card adm-vazio">Carregando...</div>;
  const atual = abas.find((a) => a.id === aba) ?? abas[0];
  const infoPagina = cfg.paginasFixas.find((p) => p.id === pagina);
  return (
    <form className="adm-form" onSubmit={salvar} style={{ display: "grid", gap: 18 }}>
      <div className="adm-abas" role="tablist" aria-label="Seções da configuração">
        {abas.map((a) => <button key={a.id} type="button" role="tab" aria-selected={atual.id === a.id} onClick={() => setAba(a.id)}>{a.nome}</button>)}
      </div>
      <div className="card" role="tabpanel">
        <div className="adm-titulo-form"><h2>{atual.nome}{atual.id === "paginas" && infoPagina ? ` — ${infoPagina.nome}` : ""}</h2></div>
        {atual.texto && <p className="texto-mut" style={{ marginTop: -8 }}>{atual.texto}</p>}
        {atual.id === "paginas" ? (
          <>
            <div className="adm-abas sub" role="tablist" aria-label="Página" style={{ marginBottom: 16 }}>
              {cfg.paginasFixas.map((p) => <button key={p.id} type="button" role="tab" aria-selected={pagina === p.id} onClick={() => setPagina(p.id)}>{p.nome}</button>)}
            </div>
            {infoPagina && <EditorTextos key={pagina} secao={pagina} comFundo valor={paginas[pagina] || {}} mudar={(x) => setPaginas((o) => ({ ...o, [pagina]: x }))} />}
          </>
        ) : (
          <>
            {atual.id === "inicio" && (
              <div style={{ display: "grid", gap: 18, marginBottom: 18 }}>
                <EditorTextos key="inicio" secao="inicio" comFundo={false} valor={paginas.inicio || {}} mudar={(x) => setPaginas((o) => ({ ...o, inicio: x }))} />
                <CampoFundo rotulo="Fundo do topo (vale em todos os layouts)" valor={fundoTopo} mudar={setFundoTopo} padraoUrl={cfg.bannerPadrao} />
              </div>
            )}
            <div className={atual.checks ? "adm-checks" : "grade-form"}>
              {camposDe(atual).map((c) => <CampoForm key={c.nome} campo={c} valor={v[c.nome]} mudar={mudar(c.nome)} />)}
            </div>
            {atual.id === "menu" && (cfg.menu || cfg.menuFixo) && <ItensMenu itens={itensMenu} mudar={setItensMenu} />}
            {atual.id === "menu" && <PaginaAbertura valor={abertura} mudar={setAbertura} />}
          </>
        )}
      </div>
      {erro && <div className="chat-erro" role="alert">{erro}</div>}
      <div className="acoes-form" style={{ marginTop: 0 }}>
        <button type="submit" className="btn btn-primary" disabled={salvando}><Save size={16} /> {salvando ? "Salvando..." : "Salvar configuração"}</button>
        <span className="texto-mut">Um só botão salva todas as abas.</span>
        <button type="button" className="btn btn-outline" style={{ marginLeft: "auto" }} disabled={salvando} onClick={restaurar}
          title="Layout, visual, fontes, fundos, cabeçalhos, menu e página de abertura voltam ao padrão"><RotateCcw size={16} /> Restaurar o modelo padrão</button>
      </div>
    </form>
  );
}

export default function ConfiguracaoSite({ def }: { def: Cadastro }) {
  useTituloAdmin(def.titulo);
  return <Protegido permissao={def.permissao}><Formulario def={def} /></Protegido>;
}
