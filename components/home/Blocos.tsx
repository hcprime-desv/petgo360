// BLOCOS DA PÁGINA INICIAL do PetGo360 (dono, 01/12/2026) — os mesmos em todos os layouts do site (lib/layoutsHome.ts), cada
// layout só muda a ORDEM e a forma de mostrar. As âncoras do menu (#inicio, #como-funciona, #modulos, #veterinarios, #denuncia,
// #baixar, #contato) ficam em todos — o topo e as molduras apontam para elas.
import Link from "next/link";
import { CheckCircle2, ChevronRight, ShieldAlert, ShieldCheck } from "lucide-react";
import Modulos from "@/components/Modulos";
import type { ConfigSite } from "@/lib/site";

export const PASSOS = [
  { titulo: "Cadastre seu pet", texto: "Raça, peso, microchip, alergias. Grátis para 1 pet." },
  { titulo: "Registre as vacinas", texto: "Data, lote e próxima dose. O app avisa antes de vencer." },
  { titulo: "Mostre o QR Code", texto: "Na clínica ou no pet shop, o profissional abre a carteira no celular dele." },
  { titulo: "Ele valida na hora", texto: "O veterinário registra a vacina e você recebe o aviso: “Validado por profissional”." },
];

export function ComoFunciona({ soft = false }: { soft?: boolean }) {
  return (
    <section className={`section${soft ? " soft" : ""}`} id="como-funciona">
      <div className="container">
        <div className="section-head">
          <div><div className="eyebrow">Como funciona</div><h2>Simples para o tutor, <span className="destaque">rápido para o vet</span></h2></div>
          <p>O PetGo360 é o gestor da vida do seu pet. Comece grátis com as vacinas e acrescente só o que fizer sentido.</p>
        </div>
        <div className="flow">{PASSOS.map((p) => <div className="step" key={p.titulo}><strong>{p.titulo}</strong><p>{p.texto}</p></div>)}</div>
      </div>
    </section>
  );
}

export function BlocoModulos({ soft = true, titulo }: { soft?: boolean; titulo?: React.ReactNode }) {
  return (
    <section className={`section${soft ? " soft" : ""}`} id="modulos">
      <div className="container">
        <div className="section-head">
          <div><div className="eyebrow">Módulos</div><h2>{titulo ?? <>Pague só pelo que <span className="destaque">usar</span></>}</h2></div>
          <p>Grátis: 1 pet e as vacinas. Histórico de saúde, alimentação, PDF completo, alertas por WhatsApp e mais pets são módulos — ou leve o pacote Completo.</p>
        </div>
        <Modulos />
      </div>
    </section>
  );
}

export function Veterinarios() {
  return (
    <section className="section" id="veterinarios">
      <div className="container two-col">
        <div>
          <div className="eyebrow">Para veterinários e pet shops</div>
          <h2 className="h2-grande">Leia o QR Code e <span className="destaque" style={{ color: "var(--green)" }}>valide na hora</span></h2>
          <p className="texto-mut">Você não precisa instalar nada nem ter cadastro. Aponte a câmera do celular para o QR Code que o tutor mostrar: a carteira do pet abre no navegador, com vacinas, alergias e histórico.</p>
          <ul className="lista-check">
            <li>Registre a vacina aplicada (com lote e próxima dose) em segundos.</li>
            <li>Confirme as vacinas que o tutor declarou — elas passam a “Validado por profissional”.</li>
            <li>O QR vale 10 minutos; aberto, a página fica liberada por 1 hora.</li>
            <li>O tutor recebe o aviso de que você atualizou a carteira.</li>
          </ul>
        </div>
        <div className="panel">
          <div className="panel-head"><b>Carteira do pet</b><div className="panel-sub">aberta pelo QR Code · sem aplicativo</div></div>
          <div className="panel-body">
            <div className="checks" style={{ margin: 0 }}>
              <div className="check"><span className="dot"><CheckCircle2 size={14} /></span>V10 · 2ª dose · Lote 23A · Validado por profissional</div>
              <div className="check"><span className="dot"><CheckCircle2 size={14} /></span>Antirrábica · próxima em 12/2026</div>
              <div className="check"><span className="dot"><ShieldCheck size={14} /></span>Alergia: dipirona</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export function Denuncia() {
  return (
    <section className="section" id="denuncia">
      <div className="container">
        <div className="dp-chamada">
          <span className="dp-icone"><ShieldAlert size={30} /></span>
          <div style={{ flex: 1 }}>
            <span className="eyebrow">Utilidade pública · anônimo</span>
            <h2 style={{ margin: "4px 0 2px" }}>Pet Denúncia</h2>
            <div style={{ fontWeight: 800, margin: "0 0 6px", opacity: 0.9 }}>Sua voz na proteção dos animais</div>
            <p style={{ margin: 0 }}>Viu maus-tratos a um animal? Denuncie pelo site, pelo app ou pelo WhatsApp. Não registramos quem denuncia — a central encaminha ao órgão competente do seu município.</p>
          </div>
          <Link className="btn btn-primary" href="/denuncia">Denunciar <ChevronRight size={18} /></Link>
        </div>
      </div>
    </section>
  );
}

/** Botões das lojas (Google Play e App Store) — "em breve" sem o link na Configuração do site. */
export function Lojas({ config }: { config: ConfigSite }) {
  const play = config.googlePlay, store = config.appStore;
  return (
    <>
      <a href={play || "#"} className="loja" aria-label={play ? "Baixar no Google Play" : "Google Play (em breve)"} target={play ? "_blank" : undefined} rel="noreferrer"><span className="loja-ic">▶</span><span><small>{play ? "Disponível no" : "Em breve no"}</small><b>Google Play</b></span></a>
      <a href={store || "#"} className="loja" aria-label={store ? "Baixar na App Store" : "App Store (em breve)"} target={store ? "_blank" : undefined} rel="noreferrer"><span className="loja-ic"></span><span><small>{store ? "Disponível na" : "Em breve na"}</small><b>App Store</b></span></a>
    </>
  );
}

export function Baixar({ config }: { config: ConfigSite }) {
  return (
    <section className="section soft" id="baixar">
      <div className="container">
        <div className="cta">
          <div>
            <div className="eyebrow">Baixe grátis</div>
            <h2>O seu pet merece um passaporte de saúde.</h2>
            <p>Disponível para Android e iPhone. Comece grátis com 1 pet e as vacinas.</p>
          </div>
          <div className="cta-acoes"><Lojas config={config} /></div>
        </div>
      </div>
    </section>
  );
}

/** Celular com a tela inicial do app (versão clara/escura conforme o tema do site). */
export function CelularApp({ className = "" }: { className?: string }) {
  return (
    <div className={`pg-celular ${className}`}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img className="pg-cel-escuro" src="/images/app-inicio-escuro.jpg" alt="Tela inicial do app PetGo360" />
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img className="pg-cel-claro" src="/images/app-inicio-claro.jpg" alt="Tela inicial do app PetGo360" />
    </div>
  );
}
