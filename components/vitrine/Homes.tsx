// CÓPIA gerada por scripts/copiar-vitrine-site.py — NÃO edite aqui: altere em packages/layout/src/sites/vitrine e copie de novo.
// VITRINE — PÁGINAS INICIAIS dos 9 layouts (desenho do Portal 181, conteúdo do adaptador do site: lib/vitrineSite.tsx).
// Servidor (SEO) e navegador. Estilos: app/vitrine.css (hm-*, gd-*). Cópia do kit — copiar-vitrine-site.py.
// Os layouts de MOLDURA própria (lateral, dividida, mosaico, jornal) têm a navegação em components/vitrine/Moldura.tsx.
import Link from "next/link";
import { ArrowRight, ChevronRight, Search } from "lucide-react";
import { rotulo, type Acao, type Cartao, type ConteudoVitrine, type IdLayout } from "@/lib/vitrine/vitrine";
import { FotoVitrine, IconeVitrine, TituloDestaque } from "./Pecas";

type P = { c: ConteudoVitrine };

/** Link interno (Link) ou externo/telefone (a). */
function Ir({ href, className, children, novaAba, style, ...resto }: { href: string; className?: string; children: React.ReactNode; novaAba?: boolean; style?: React.CSSProperties; "data-ajuste"?: string }) {
  const externo = /^(https?:|mailto:|tel:|#)/.test(href) || novaAba;
  return externo
    ? <a href={href} className={className} style={style} {...resto} target={novaAba ? "_blank" : undefined} rel={novaAba ? "noopener noreferrer" : undefined}>{children}</a>
    : <Link href={href || "/"} className={className} style={style} {...resto}>{children}</Link>;
}
const Titulo = ({ c }: P) => <TituloDestaque texto={c.topo.titulo} />;
/** fundo do topo: a imagem/cor em --banner e, com tamanho/foco escolhidos, o ajuste (data-ajuste) */
const fundoTopo = (c: ConteudoVitrine) => ({ style: { ["--banner" as any]: c.topo.banner, ...(c.topo.ajuste ?? {}) } as React.CSSProperties, ...(c.topo.ajuste ? { "data-ajuste": "" } : {}) });
/** Botão de duas linhas */
function BotaoGrande({ a, classe }: { a: Acao; classe: string }) {
  return (
    <Ir href={a.href} className={`btn btn-grande ${classe}`} novaAba={a.novaAba}>
      <IconeVitrine nome={a.icone || "send"} tamanho={24} /><span><b>{a.rotulo}</b>{a.sub && <small>{a.sub}</small>}</span>
    </Ir>
  );
}
const acoesTopo = (c: ConteudoVitrine) => [...c.acoes, ...(c.contato ? [c.contato] : [])];

// ═══ CLÁSSICO (genérico — o site pode usar a página inicial própria dele no lugar) ═══════════════════════════════════════
export function HomeClassico({ c }: P) {
  const [a1, a2] = c.acoes;
  return (
    <>
      <section className="hero" id="inicio">
        <div className="hero-bg" {...fundoTopo(c)} style={{ ...fundoTopo(c).style, ["--banner-mobile" as any]: c.topo.banner }} />
        <div className="container hero-inner">
          <div className="hero-copy">
            {c.topo.chamada && <div className="eyebrow">{c.topo.chamada}</div>}
            <h1><Titulo c={c} /></h1>
            {c.topo.resumo && <p>{c.topo.resumo}</p>}
            <div className="hero-actions">
              {a1 && <BotaoGrande a={a1} classe="ml-btn-forte" />}
              {a2 && <BotaoGrande a={a2} classe="btn-outline-green" />}
            </div>
          </div>
          {c.numeros.length > 0 && (
            <div className="hero-numeros">
              {c.numeros.slice(0, 3).map((n) => <div className="numero" key={n.rotulo}><span className="numero-ic"><IconeVitrine nome={n.icone} /></span><div><strong>{n.valor}</strong><span>{n.rotulo}</span></div></div>)}
            </div>
          )}
        </div>
      </section>
      {c.atalhos.length > 0 && (
        <section className="section">
          <div className="container">
            <div className="hm-inst-servicos">
              {c.atalhos.map((s) => <Ir key={s.href + s.titulo} href={s.href} className="hm-inst-servico"><span className="hm-inst-ic"><IconeVitrine nome={s.icone} tamanho={26} /></span><b>{s.titulo}</b>{s.texto && <span>{s.texto}</span>}</Ir>)}
            </div>
          </div>
        </section>
      )}
      <Passos c={c} />
      <Cta c={c} />
    </>
  );
}

function Passos({ c }: P) {
  if (!c.passos.length) return null;
  return (
    <section className="section soft">
      <div className="container">
        <div className="hm-inst-titulo"><h2>{rotulo(c.idioma, "comoFunciona")}</h2></div>
        <div className="flow">{c.passos.map((p) => <div className="step" key={p.titulo}><strong>{p.titulo}</strong><p>{p.texto}</p></div>)}</div>
      </div>
    </section>
  );
}
function Cta({ c }: P) {
  if (!c.cta) return null;
  return (
    <section className="section">
      <div className="container">
        <div className="cta">
          <div>{c.cta.chamada && <div className="eyebrow">{c.cta.chamada}</div>}<h2>{c.cta.titulo}</h2>{c.cta.texto && <p>{c.cta.texto}</p>}</div>
          <div className="cta-acoes">
            {c.acoes[0] && <Ir href={c.acoes[0].href} className="btn ml-btn-forte"><IconeVitrine nome={c.acoes[0].icone || "send"} tamanho={18} /> {c.acoes[0].rotulo}</Ir>}
            {c.contato && <Ir href={c.contato.href} className="btn btn-outline"><IconeVitrine nome={c.contato.icone || "phone"} tamanho={18} /> {c.contato.rotulo}</Ir>}
          </div>
        </div>
      </div>
    </section>
  );
}

// ═══ INSTITUCIONAL ═══════════════════════════════════════════════════════════════════════════════════════════════════════
export function HomeInstitucional({ c }: P) {
  const L = (k: Parameters<typeof rotulo>[1]) => rotulo(c.idioma, k);
  return (
    <div className="hm-inst">
      <div className="hm-inst-faixa"><div className="container"><IconeVitrine nome="shield" tamanho={15} /> <b>{c.nome}</b>{c.slogan ? <> · {c.slogan}</> : null}
        {c.contato && <span className="hm-inst-faixa-dir"><IconeVitrine nome={c.contato.icone || "phone"} tamanho={14} /> <Ir href={c.contato.href}><b>{c.contato.rotulo}</b></Ir>{c.contato.sub ? <> — {c.contato.sub}</> : null}</span>}
      </div></div>

      <section className="hm-inst-topo" {...fundoTopo(c)}>
        <div className="container hm-inst-topo-in">
          <div>
            {c.topo.chamada && <div className="eyebrow">{c.topo.chamada}</div>}
            <h1><Titulo c={c} /></h1>
            {c.topo.resumo && <p>{c.topo.resumo}</p>}
            <div className="hm-inst-acoes">
              {c.acoes.map((a, i) => <Ir key={a.href + a.rotulo} href={a.href} novaAba={a.novaAba} className={`btn ${i === 0 ? "ml-btn-forte" : "btn-outline"}`}><IconeVitrine nome={a.icone || (i ? "search" : "send")} tamanho={18} /> {a.rotulo}</Ir>)}
            </div>
          </div>
          {c.atalhos.length > 0 && (
            <aside className="hm-inst-rapido">
              <h3>{L("acessoRapido")}</h3>
              {c.atalhos.slice(0, 6).map((s) => <Ir key={s.href + s.titulo} href={s.href}>{s.titulo}<ChevronRight size={16} /></Ir>)}
            </aside>
          )}
        </div>
      </section>

      {c.atalhos.length > 0 && (
        <section className="section">
          <div className="container">
            <div className="hm-inst-titulo"><h2>{L("servicos")}</h2><p>{L("escolha")}</p></div>
            <div className="hm-inst-servicos">
              {c.atalhos.map((s) => <Ir key={s.href + s.titulo} href={s.href} className="hm-inst-servico"><span className="hm-inst-ic"><IconeVitrine nome={s.icone} tamanho={26} /></span><b>{s.titulo}</b>{s.texto && <span>{s.texto}</span>}</Ir>)}
            </div>
          </div>
        </section>
      )}

      {(c.sobre || c.garantias.length > 0) && (
        <section className="section soft">
          <div className="container hm-inst-sobre">
            <div>
              {c.sobre?.chamada && <div className="eyebrow">{c.sobre.chamada}</div>}
              {c.sobre && <h2>{c.sobre.titulo}</h2>}
              {c.sobre?.textos.map((t, i) => <p key={i}>{t}</p>)}
            </div>
            <ul className="hm-inst-garantias">
              {c.garantias.slice(0, 4).map((g) => <li key={g.titulo}><IconeVitrine nome={g.icone || "check-circle"} tamanho={20} /><div><b>{g.titulo}</b><span>{g.texto}</span></div></li>)}
            </ul>
          </div>
        </section>
      )}

      {c.noticias && c.noticias.itens.length > 0 && (
        <section className="section">
          <div className="container">
            <div className="hm-inst-titulo"><h2>{c.noticias.titulo}</h2><Ir href={c.noticias.href}>{L("verTodos")} <ArrowRight size={15} /></Ir></div>
            <ul className="hm-inst-noticias">
              {c.noticias.itens.slice(0, 5).map((n) => <li key={n.href + n.titulo}><time>{n.data}</time><Ir href={n.href}><b>{n.titulo}</b>{n.texto && <span>{n.texto}</span>}</Ir></li>)}
            </ul>
          </div>
        </section>
      )}

      {c.canais.length > 0 && (
        <section className="section soft">
          <div className="container">
            <div className="hm-inst-titulo"><h2>{L("canais")}</h2></div>
            <div className="hm-inst-canais">
              {c.canais.map((k) => <Ir key={k.href + k.titulo} href={k.href}><IconeVitrine nome={k.icone} /><b>{k.titulo}</b>{k.texto && <span>{k.texto}</span>}</Ir>)}
            </div>
          </div>
        </section>
      )}
    </div>
  );
}

// ═══ IMPACTO ═════════════════════════════════════════════════════════════════════════════════════════════════════════════
export function HomeImpacto({ c }: P) {
  const L = (k: Parameters<typeof rotulo>[1]) => rotulo(c.idioma, k);
  return (
    <div className="hm-imp">
      <section className="hm-imp-topo" {...fundoTopo(c)}>
        <div className="container hm-imp-topo-in">
          {c.topo.chamada && <div className="eyebrow">{c.topo.chamada}</div>}
          <h1><Titulo c={c} /></h1>
          {c.topo.resumo && <p>{c.topo.resumo}</p>}
          <div className="hm-imp-acoes">
            {acoesTopo(c).slice(0, 2).map((a, i) => <BotaoGrande key={a.href + a.rotulo} a={a} classe={i === 0 ? "ml-btn-forte" : "btn-outline"} />)}
          </div>
          {c.numeros.length > 0 && (
            <div className="hm-imp-numeros">
              {c.numeros.slice(0, 4).map((n) => n.href ? <Ir key={n.rotulo} href={n.href}><strong>{n.valor}</strong><span>{n.rotulo}</span></Ir> : <span key={n.rotulo}><strong>{n.valor}</strong><span>{n.rotulo}</span></span>)}
            </div>
          )}
        </div>
      </section>

      {c.listas.map((l, k) => (
        <div key={l.id}>
          {l.itens.length > 0 && (
            <section className={`section hm-imp-faixa${k % 2 ? " soft" : ""}`}>
              <div className="container">
                <div className="hm-imp-titulo"><div>{l.chamada && <div className="eyebrow">{l.chamada}</div>}<h2>{l.titulo}</h2></div>{l.href && <Ir href={l.href} className="btn btn-outline">{L("verTodos")} <ArrowRight size={16} /></Ir>}</div>
                <div className="hm-imp-pessoas">
                  {l.itens.slice(0, 8).map((p) => (
                    <Ir key={p.href + p.titulo} href={p.href} className="hm-imp-pessoa">
                      <FotoVitrine src={p.imagem} alt={p.titulo} icone={p.icone} />
                      <div><b>{p.titulo}</b>{p.texto && <span>{p.texto}</span>}{p.selo && <em><IconeVitrine nome="star" tamanho={13} /> {p.selo}</em>}</div>
                    </Ir>
                  ))}
                </div>
              </div>
            </section>
          )}
          {k === 0 && c.cta && (
            <section className="section hm-imp-recompensa">
              <div className="container hm-imp-recompensa-in">
                <div><IconeVitrine nome="sparkles" tamanho={40} /><div>{c.cta.chamada && <div className="eyebrow">{c.cta.chamada}</div>}<h2>{c.cta.titulo}</h2>{c.cta.texto && <p>{c.cta.texto}</p>}</div></div>
                {c.acoes[0] && <Ir href={c.acoes[0].href} className="btn ml-btn-forte">{c.acoes[0].rotulo} <ArrowRight size={16} /></Ir>}
              </div>
            </section>
          )}
        </div>
      ))}

      {c.noticias && c.noticias.itens.length > 0 && (
        <section className="section soft">
          <div className="container">
            <div className="hm-imp-titulo"><div><h2>{c.noticias.titulo}</h2></div><Ir href={c.noticias.href} className="btn btn-outline">{L("verTodos")} <ArrowRight size={16} /></Ir></div>
            <div className="hm-imp-noticias">
              {c.noticias.itens.slice(0, 3).map((n) => (
                <Ir key={n.href + n.titulo} href={n.href} className="hm-imp-noticia" style={n.imagem ? ({ ["--img" as any]: `url('${n.imagem}')` }) : undefined}>
                  <time>{n.data}</time><b>{n.titulo}</b>
                </Ir>
              ))}
            </div>
          </div>
        </section>
      )}
    </div>
  );
}

// ═══ COMPACTO ════════════════════════════════════════════════════════════════════════════════════════════════════════════
export function HomeCompacto({ c }: P) {
  const L = (k: Parameters<typeof rotulo>[1]) => rotulo(c.idioma, k);
  return (
    <div className="hm-cmp">
      <div className="hm-cmp-col">
        <section className="hm-cmp-topo">
          {c.topo.chamada && <div className="hm-cmp-selo"><IconeVitrine nome="lock" tamanho={14} /> {c.topo.chamada}</div>}
          <h1><Titulo c={c} /></h1>
          {c.topo.resumo && <p>{c.topo.resumo}</p>}
        </section>
        <div className="hm-cmp-botoes">
          {acoesTopo(c).map((a, i) => (
            <Ir key={a.href + a.rotulo} href={a.href} novaAba={a.novaAba} className={`hm-cmp-botao${i === 0 ? " forte" : ""}`}><IconeVitrine nome={a.icone || "send"} tamanho={24} /><span><b>{a.rotulo}</b>{a.sub && <small>{a.sub}</small>}</span><ChevronRight size={20} /></Ir>
          ))}
        </div>
        {c.atalhos.length > 0 && (
          <nav className="hm-cmp-lista" aria-label={L("atalhos")}>
            {c.atalhos.map((a) => <Ir key={a.href + a.titulo} href={a.href}><span className="hm-cmp-ic"><IconeVitrine nome={a.icone} /></span>{a.titulo}<ChevronRight size={18} /></Ir>)}
          </nav>
        )}
        {c.noticias && c.noticias.itens.length > 0 && (
          <section className="hm-cmp-noticias">
            <h2>{L("ultimas")}</h2>
            {c.noticias.itens.slice(0, 3).map((n) => (
              <Ir key={n.href + n.titulo} href={n.href} className="hm-cmp-noticia">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                {n.imagem ? <img src={n.imagem} alt="" loading="lazy" /> : <span className="hm-cmp-ic"><IconeVitrine nome="megaphone" tamanho={20} /></span>}
                <div><b>{n.titulo}</b><time>{n.data}</time></div>
              </Ir>
            ))}
          </section>
        )}
      </div>
    </div>
  );
}

// ═══ MENU LATERAL (a barra é da moldura) ═════════════════════════════════════════════════════════════════════════════════
export function HomeLateral({ c }: P) {
  const L = (k: Parameters<typeof rotulo>[1]) => rotulo(c.idioma, k);
  const [l1, l2] = c.listas;
  return (
    <div className="hm-lat-conteudo">
      <section className="hm-lat-boasvindas" {...fundoTopo(c)}>
        <div>
          {c.topo.chamada && <span className="hm-lat-selo"><IconeVitrine nome="lock" tamanho={13} /> {c.topo.chamada}</span>}
          <h1><Titulo c={c} /></h1>
          {c.topo.resumo && <p>{c.topo.resumo}</p>}
          <div className="hm-lat-acoes">
            {c.acoes.slice(0, 2).map((a, i) => <Ir key={a.href + a.rotulo} href={a.href} novaAba={a.novaAba} className={`btn ${i === 0 ? "ml-btn-forte" : "hm-btn-vidro"}`}><IconeVitrine nome={a.icone || (i ? "search" : "send")} tamanho={17} /> {a.rotulo}</Ir>)}
          </div>
        </div>
      </section>

      {(c.numeros.length > 0 || c.contato) && (
        <div className="hm-lat-kpis">
          {c.numeros.slice(0, c.contato ? 3 : 4).map((n) => (
            <Ir key={n.rotulo} href={n.href || "#"} className="hm-lat-kpi"><IconeVitrine nome={n.icone || "bar-chart"} /><strong>{n.valor}</strong><span>{n.rotulo}</span></Ir>
          ))}
          {c.contato && <Ir href={c.contato.href} className="hm-lat-kpi"><IconeVitrine nome={c.contato.icone || "phone"} /><strong>{c.contato.rotulo}</strong><span>{c.contato.sub}</span></Ir>}
        </div>
      )}

      <div className="hm-lat-duas">
        {l1 && l1.itens.length > 0 && (
          <section className="hm-lat-cartao">
            <header><h2>{l1.titulo}</h2>{l1.href && <Ir href={l1.href}>{L("verTodos")} <ArrowRight size={14} /></Ir>}</header>
            {l1.itens.slice(0, 5).map((p) => (
              <Ir key={p.href + p.titulo} href={p.href} className="hm-lat-linha">
                <FotoVitrine src={p.imagem} alt={p.titulo} className="hm-lat-av" icone={p.icone} />
                <div><b>{p.titulo}</b>{p.texto && <span>{p.texto}</span>}</div>
                {p.selo && <em>{p.selo}</em>}
              </Ir>
            ))}
          </section>
        )}
        {c.noticias && c.noticias.itens.length > 0 ? (
          <section className="hm-lat-cartao">
            <header><h2>{c.noticias.titulo}</h2><Ir href={c.noticias.href}>{L("verTodos")} <ArrowRight size={14} /></Ir></header>
            {c.noticias.itens.slice(0, 4).map((n) => (
              <Ir key={n.href + n.titulo} href={n.href} className="hm-lat-linha">
                <FotoVitrine src={n.imagem} alt="" className="hm-lat-mini" icone="megaphone" />
                <div><b>{n.titulo}</b><span>{n.data}</span></div>
              </Ir>
            ))}
          </section>
        ) : c.atalhos.length > 0 && (
          <section className="hm-lat-cartao">
            <header><h2>{L("acessoRapido")}</h2></header>
            {c.atalhos.slice(0, 5).map((a) => (
              <Ir key={a.href + a.titulo} href={a.href} className="hm-lat-linha">
                <span className="hm-sem-foto hm-lat-mini"><IconeVitrine nome={a.icone} /></span>
                <div><b>{a.titulo}</b>{a.texto && <span>{a.texto}</span>}</div>
              </Ir>
            ))}
          </section>
        )}
      </div>

      {l2 && l2.itens.length > 0 && (
        <section className="hm-lat-cartao">
          <header><h2>{l2.titulo}</h2>{l2.href && <Ir href={l2.href}>{L("verTodos")} <ArrowRight size={14} /></Ir>}</header>
          <div className="hm-lat-fotos">
            {l2.itens.slice(0, 6).map((p) => <Ir key={p.href + p.titulo} href={p.href}><FotoVitrine src={p.imagem} alt={p.titulo} icone={p.icone} /><b>{p.titulo}</b>{p.texto && <span>{p.texto}</span>}</Ir>)}
          </div>
        </section>
      )}
    </div>
  );
}

// ═══ TELA DIVIDIDA (a chamada fixa é da moldura; aqui o lado que rola) ═══════════════════════════════════════════════════
export function HomeDividida({ c }: P) {
  const L = (k: Parameters<typeof rotulo>[1]) => rotulo(c.idioma, k);
  const l1 = c.listas[0];
  return (
    <div className="hm-div-rolagem">
      {c.atalhos.length > 0 && (
        <section className="hm-div-bloco">
          <h2>{L("oQueProcura")}</h2>
          <div className="hm-div-atalhos">
            {c.atalhos.map((i) => <Ir key={i.href + i.titulo} href={i.href}><span><IconeVitrine nome={i.icone} tamanho={16} /></span>{i.titulo}<ChevronRight size={16} /></Ir>)}
          </div>
        </section>
      )}
      {l1 && l1.itens.length > 0 && (
        <section className="hm-div-bloco">
          <div className="hm-div-titulo"><h2>{l1.titulo}</h2>{l1.href && <Ir href={l1.href}>{L("verTodos")} <ArrowRight size={14} /></Ir>}</div>
          <div className="hm-div-pessoas">
            {l1.itens.slice(0, 6).map((p) => <Ir key={p.href + p.titulo} href={p.href}><FotoVitrine src={p.imagem} alt={p.titulo} icone={p.icone} /><b>{p.titulo}</b>{p.selo ? <em>{p.selo}</em> : p.texto ? <span>{p.texto}</span> : null}</Ir>)}
          </div>
        </section>
      )}
      {c.cta && (
        <section className="hm-div-bloco hm-div-destaque">
          <IconeVitrine nome="sparkles" tamanho={30} /><div>{c.cta.chamada && <small>{c.cta.chamada}</small>}<b>{c.cta.titulo}</b>{c.cta.texto && <span>{c.cta.texto}</span>}</div>
          {c.acoes[0] && <Ir href={c.acoes[0].href} className="btn btn-outline">{c.acoes[0].rotulo} <ArrowRight size={15} /></Ir>}
        </section>
      )}
      {c.noticias && c.noticias.itens.length > 0 && (
        <section className="hm-div-bloco">
          <div className="hm-div-titulo"><h2>{c.noticias.titulo}</h2><Ir href={c.noticias.href}>{L("verTodos")} <ArrowRight size={14} /></Ir></div>
          {c.noticias.itens.slice(0, 4).map((n) => <Ir key={n.href + n.titulo} href={n.href} className="hm-div-noticia"><time>{n.data}</time><b>{n.titulo}</b></Ir>)}
        </section>
      )}
      {c.passos.length > 0 && (
        <section className="hm-div-bloco">
          <h2>{L("comoFunciona")}</h2>
          {c.passos.map((p, i) => <div key={p.titulo} className="hm-div-noticia"><time>{i + 1}</time><b>{p.titulo}</b><span>{p.texto}</span></div>)}
        </section>
      )}
    </div>
  );
}

// ═══ MOSAICO (bento) ═════════════════════════════════════════════════════════════════════════════════════════════════════
export function HomeMosaico({ c }: P) {
  const L = (k: Parameters<typeof rotulo>[1]) => rotulo(c.idioma, k);
  const [a1, a2] = c.acoes;
  const p = c.listas[0]?.itens[0]; const d = c.listas[1]?.itens[0];
  const not = c.noticias?.itens ?? [];
  const n = not[0];
  const atalho = c.atalhos[0];
  return (
    <div className="hm-mos">
      <div className="container hm-mos-grade">
        <Ir href={a1?.href || "/"} className="hm-mos-b hm-mos-principal" {...fundoTopo(c)}>
          {c.topo.chamada && <span className="hm-mos-tag"><IconeVitrine nome="lock" tamanho={13} /> {c.topo.chamada}</span>}
          <h1><Titulo c={c} /></h1>
          {a1 && <span className="hm-mos-seta">{a1.rotulo} <ArrowRight size={20} /></span>}
        </Ir>
        {c.contato && <Ir href={c.contato.href} className="hm-mos-b hm-mos-contato"><IconeVitrine nome={c.contato.icone || "phone"} tamanho={26} /><strong style={{ fontSize: c.contato.rotulo.length > 6 ? 30 : undefined }}>{c.contato.rotulo}</strong>{c.contato.sub && <span>{c.contato.sub}</span>}</Ir>}
        {a2 && <Ir href={a2.href} className="hm-mos-b hm-mos-acomp"><IconeVitrine nome={a2.icone || "file-search"} tamanho={26} /><b>{a2.rotulo}</b>{a2.sub && <span>{a2.sub}</span>}</Ir>}
        {p && (
          <Ir href={p.href} className="hm-mos-b hm-mos-foto">
            <FotoVitrine src={p.imagem} alt={p.titulo} icone={p.icone} />
            <div><small>{c.listas[0].titulo}</small><b>{p.titulo}</b>{p.selo && <em>{p.selo}</em>}</div>
          </Ir>
        )}
        {c.numeros.length > 0 && (
          <div className="hm-mos-b hm-mos-numeros">
            {c.numeros.slice(0, 3).map((x) => <Ir key={x.rotulo} href={x.href || "#"}><strong>{x.valor}</strong><span>{x.rotulo}</span></Ir>)}
          </div>
        )}
        {n && (
          <Ir href={n.href} className="hm-mos-b hm-mos-noticia" style={n.imagem ? ({ ["--img" as any]: `url('${n.imagem}')` }) : undefined}>
            <small>{rotulo(c.idioma, "noticias")}{n.data ? ` · ${n.data}` : ""}</small><b>{n.titulo}</b>
          </Ir>
        )}
        {d && (
          <Ir href={d.href} className="hm-mos-b hm-mos-foto hm-mos-desap">
            <FotoVitrine src={d.imagem} alt={d.titulo} icone={d.icone} />
            <div><small>{c.listas[1].titulo}</small><b>{d.titulo}</b>{d.texto && <span>{d.texto}</span>}</div>
          </Ir>
        )}
        {atalho && <Ir href={atalho.href} className="hm-mos-b hm-mos-baralho"><IconeVitrine nome={atalho.icone} tamanho={30} /><b>{atalho.titulo}</b>{atalho.texto && <span>{atalho.texto}</span>}</Ir>}
        {(c.sobre || c.passos.length > 0) && (
          <div className="hm-mos-b hm-mos-sobre"><IconeVitrine nome="book-open" tamanho={24} /><b>{c.sobre?.titulo || L("comoFunciona")}</b><span>{c.sobre?.textos[0] || c.passos.map((x) => x.titulo).join(" · ")}</span></div>
        )}
        {(not.length > 1 ? not.slice(1, 3) : c.atalhos.slice(1, 3)).map((x) => (
          <Ir key={x.href + x.titulo} href={x.href} className="hm-mos-b hm-mos-texto">{x.data && <small>{x.data}</small>}<b>{x.titulo}</b>{!x.data && x.texto && <span>{x.texto}</span>}</Ir>
        ))}
      </div>
    </div>
  );
}

// ═══ JORNAL (o cabeçalho de jornal é da moldura) ══════════════════════════════════════════════════════════════════════════
export function HomeJornal({ c }: P) {
  const L = (k: Parameters<typeof rotulo>[1]) => rotulo(c.idioma, k);
  // sem notícias, a 1ª lista faz as vezes de matérias
  const materias: Cartao[] = c.noticias?.itens.length ? c.noticias.itens : (c.listas[0]?.itens ?? []);
  const [manchete, ...outras] = materias;
  const lateral = c.noticias?.itens.length ? c.listas[0] : c.listas[1];
  const secao = c.noticias?.itens.length ? c.listas[1] : c.listas[2];
  return (
    <div className="container hm-jor-corpo">
      <div className="hm-jor-principal">
        {manchete ? (
          <Ir href={manchete.href} className="hm-jor-manchete">
            <FotoVitrine src={manchete.imagem} alt="" icone={manchete.icone} />
            <small>{L("destaque")}{manchete.data ? ` · ${manchete.data}` : ""}</small>
            <h1>{manchete.titulo}</h1>
            {manchete.texto && <p>{manchete.texto}</p>}
          </Ir>
        ) : (
          <div className="hm-jor-manchete"><h1><Titulo c={c} /></h1>{c.topo.resumo && <p>{c.topo.resumo}</p>}</div>
        )}
        <div className="hm-jor-colunas">
          {outras.slice(0, 4).map((n) => (
            <Ir key={n.href + n.titulo} href={n.href} className="hm-jor-materia">
              <FotoVitrine src={n.imagem} alt="" icone={n.icone} />
              {n.data && <small>{n.data}</small>}<b>{n.titulo}</b>{n.texto && <span>{n.texto}</span>}
            </Ir>
          ))}
        </div>
        {secao && secao.itens.length > 0 && (
          <section className="hm-jor-secao">
            <h2><span>{secao.titulo}</span></h2>
            <div className="hm-jor-pessoas">
              {secao.itens.slice(0, 4).map((p) => <Ir key={p.href + p.titulo} href={p.href}><FotoVitrine src={p.imagem} alt={p.titulo} icone={p.icone} /><b>{p.titulo}</b>{p.texto && <span>{p.texto}</span>}</Ir>)}
            </div>
          </section>
        )}
      </div>
      <aside className="hm-jor-lateral">
        <div className="hm-jor-caixa hm-jor-denuncie">
          <h3>{c.topo.titulo.replace(/\*/g, "").replace(/\n/g, " ")}</h3>
          {c.topo.resumo && <p>{c.topo.resumo}</p>}
          {c.acoes.slice(0, 2).map((a, i) => <Ir key={a.href + a.rotulo} href={a.href} className={`btn ${i === 0 ? "ml-btn-forte" : "btn-outline"}`}><IconeVitrine nome={a.icone || (i ? "search" : "send")} tamanho={16} /> {a.rotulo}</Ir>)}
        </div>
        {lateral && lateral.itens.length > 0 && (
          <div className="hm-jor-caixa">
            <h2><span>{lateral.titulo}</span></h2>
            {lateral.itens.slice(0, 5).map((p, k) => (
              <Ir key={p.href + p.titulo} href={p.href} className="hm-jor-item"><i>{k + 1}</i><FotoVitrine src={p.imagem} alt={p.titulo} icone={p.icone} /><div><b>{p.titulo}</b>{p.texto && <span>{p.texto}</span>}</div></Ir>
            ))}
            {lateral.href && <Ir href={lateral.href} className="hm-jor-mais">{L("verTodos")} <ArrowRight size={14} /></Ir>}
          </div>
        )}
        {c.numeros.length > 0 && (
          <div className="hm-jor-caixa">
            {c.numeros.slice(0, 3).map((n) => <Ir key={n.rotulo} href={n.href || "#"} className="hm-jor-recomp"><b>{n.valor}</b><span>{n.rotulo}</span></Ir>)}
          </div>
        )}
      </aside>
    </div>
  );
}

// ═══ GUIADA — a pessoa acha o que precisa na primeira tela ════════════════════════════════════════════════════════════════
export function HomeGuiada({ c }: P) {
  const L = (k: Parameters<typeof rotulo>[1]) => rotulo(c.idioma, k);
  return (
    <div className="gd">
      <section className="gd-topo" {...fundoTopo(c)}>
        <div className="container gd-topo-in">
          <div className="gd-topo-txt">
            {c.topo.chamada && <div className="eyebrow">{c.topo.chamada}</div>}
            <h1><Titulo c={c} /></h1>
            {c.topo.resumo && <p>{c.topo.resumo}</p>}
            {c.busca && (
              <form className="gd-busca" role="search" action={c.busca.href} method="get">
                <div className="gd-busca-campo">
                  <Search size={20} />
                  <input name={c.busca.param} placeholder={c.busca.placeholder} aria-label={c.busca.placeholder} />
                  <button type="submit" className="btn ml-btn-forte">{L("buscar")}</button>
                </div>
              </form>
            )}
            <div className="gd-links">
              {acoesTopo(c).map((a) => <Ir key={a.href + a.rotulo} href={a.href} novaAba={a.novaAba}>{a.rotulo}</Ir>)}
            </div>
          </div>
          <span />
        </div>
      </section>

      {c.passos.length > 0 && (
        <section className="gd-passos container">
          {c.passos.slice(0, 3).map((p, i) => <div key={p.titulo}><i>{i + 1}</i><b>{p.titulo}</b><span>{p.texto}</span></div>)}
        </section>
      )}

      {c.listas.some((l) => l.itens.length) && (
        <section className="section gd-tipos">
          <div className="container">
            <div className="gd-titulo"><h2>{L("oQueProcura")}</h2></div>
            <div className="gd-grupos">
              {c.listas.filter((l) => l.itens.length).map((l) => (
                <div key={l.id} className="gd-grupo">
                  <h3><span><IconeVitrine nome={l.itens[0]?.icone || "layers"} tamanho={20} /></span>{l.titulo}</h3>
                  <div className="gd-chips">{l.itens.slice(0, 12).map((n) => <Ir key={n.href + n.titulo} href={n.href}>{n.titulo}</Ir>)}</div>
                </div>
              ))}
            </div>
            {c.cta && (
              <div className="gd-outros">
                <div><b>{c.cta.titulo}</b>{c.cta.texto && <span>{c.cta.texto}</span>}</div>
                {c.acoes[0] && <Ir href={c.acoes[0].href} className="btn ml-btn-forte">{c.acoes[0].rotulo}</Ir>}
              </div>
            )}
          </div>
        </section>
      )}

      {c.atalhos.length > 0 && (
        <section className="section soft">
          <div className="container gd-cartoes">
            {c.atalhos.map((a) => <Ir key={a.href + a.titulo} href={a.href}><IconeVitrine nome={a.icone} /><b>{a.titulo}</b>{a.texto && <span>{a.texto}</span>}<ChevronRight size={18} /></Ir>)}
          </div>
        </section>
      )}

      {c.aviso && <section className="gd-emergencia container"><IconeVitrine nome="siren" tamanho={20} /> <span>{c.aviso}</span></section>}
    </div>
  );
}

/** A página inicial do layout. `classico` = o do site, quando ele entrega um (a página inicial de sempre). */
export function HomeVitrine({ layout, conteudo, classico }: { layout: IdLayout; conteudo: ConteudoVitrine; classico?: React.ReactNode }) {
  const c = conteudo;
  switch (layout) {
    case "institucional": return <HomeInstitucional c={c} />;
    case "impacto": return <HomeImpacto c={c} />;
    case "lateral": return <HomeLateral c={c} />;
    case "dividida": return <HomeDividida c={c} />;
    case "mosaico": return <HomeMosaico c={c} />;
    case "jornal": return <HomeJornal c={c} />;
    case "guiada": return <HomeGuiada c={c} />;
    case "compacto": return <HomeCompacto c={c} />;
    default: return classico ? <>{classico}</> : <HomeClassico c={c} />;
  }
}
