// PÁGINAS INICIAIS DOS LAYOUTS do PetGo360 (dono, 01/12/2026 — lib/layoutsHome.ts). Mesmo conteúdo, organizado de outro jeito;
// os blocos (components/home/Blocos.tsx) mantêm as âncoras do menu. Menu lateral/Tela dividida/Mosaico: a navegação é da
// moldura (components/MolduraSite.tsx) — aqui só o conteúdo. Estilos: app/modelos.css (pg-*).
import Link from "next/link";
import {
  BookOpen, CalendarClock, ChevronRight, Clock, Download, FileText, HeartHandshake, Lock, MapPin, PawPrint, Pill, QrCode, Search,
  ShieldAlert, ShieldCheck, ShoppingBag, Smartphone, Stethoscope, Syringe, Users,
} from "lucide-react";
import Contato from "@/components/site/Contato";
import Perguntas from "@/components/site/Perguntas";
import { Baixar, BlocoModulos, CelularApp, ComoFunciona, Denuncia, Lojas, Veterinarios } from "./Blocos";
import type { ConfigSite } from "@/lib/site";

type P = { config: ConfigSite };

const RECURSOS = [
  { icone: <Syringe size={22} />, cor: "#06b197", titulo: "Vacinas em dia", texto: "Aviso antes de cada dose, carteira validada pelo veterinário." },
  { icone: <QrCode size={22} />, cor: "#ea534a", titulo: "QR Code", texto: "Mostre na clínica: a carteira abre no celular do profissional." },
  { icone: <Pill size={22} />, cor: "#6b46c1", titulo: "Remédios e agenda", texto: "Horários das doses, consultas, banho e tosa com lembrete." },
  { icone: <FileText size={22} />, cor: "#0284c7", titulo: "Passaporte e PDF", texto: "Identidade do pet e a carteira completa para viagens e hotéis." },
  { icone: <Search size={22} />, cor: "#f97316", titulo: "Pets perdidos", texto: "Reconhecimento pela foto: avisamos o tutor e quem encontrou." },
  { icone: <Users size={22} />, cor: "#16a34a", titulo: "Comunidade", texto: "Fotos, dicas e a família do pet: co-tutores, cuidadores, passeadores." },
];

function Recursos({ titulo = true }: { titulo?: boolean }) {
  return (
    <section className="section" id="recursos">
      <div className="container">
        {titulo && <div className="section-head"><div><div className="eyebrow">Tudo no app</div><h2>A vida do seu pet <span className="destaque">num lugar só</span></h2></div><p>Grátis para 1 pet com as vacinas. O resto você liga quando precisar.</p></div>}
        <div className="pg-recursos">
          {RECURSOS.map((r) => (
            <div key={r.titulo} className="pg-recurso"><span className="pg-recurso-ic" style={{ ["--c" as any]: r.cor }}>{r.icone}</span><b>{r.titulo}</b><p>{r.texto}</p></div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Fim({ config }: P) {
  return (<><Perguntas /><Contato config={config} /></>);
}

// ═══ CLÁSSICO — a página de sempre ═══════════════════════════════════════════════════════════════════════════════════
export function HomeClassico({ config }: P) {
  return (
    <>
      <section className="hero" id="inicio">
        <div className="hero-bg" style={{ ["--banner" as any]: "url('/images/hero-bg.jpg')", ["--banner-mobile" as any]: "url('/images/hero-bg.jpg')" }} />
        <div className="container hero-inner">
          <div className="hero-copy">
            <div className="eyebrow">Carteira de vacinação digital</div>
            <h1>O passaporte de saúde<span className="g">do seu pet.</span></h1>
            <p>Nunca mais perca a carteirinha de papel. Vacinas, saúde e alimentação no celular, para mostrar em qualquer clínica ou pet shop pelo QR Code.</p>
            <div className="hero-actions">
              <Link href="#baixar" className="btn btn-grande btn-primary"><Download size={28} aria-hidden /><span><b>Baixar o app</b><small>grátis para 1 pet</small></span><ChevronRight size={20} aria-hidden /></Link>
              <Link href="#veterinarios" className="btn btn-grande btn-outline-green"><Stethoscope size={28} aria-hidden /><span><b>Sou veterinário</b><small>como funciona o QR</small></span><ChevronRight size={20} aria-hidden /></Link>
            </div>
            <div className="chips">
              <span className="chip"><span className="chip-ic"><Smartphone size={18} /></span>Dados no seu celular</span>
              <span className="chip"><span className="chip-ic"><Lock size={18} /></span>LGPD</span>
              <span className="chip"><span className="chip-ic"><Clock size={18} /></span>QR de 10 minutos</span>
            </div>
          </div>
          <div className="hero-numeros">
            <div className="numero"><span className="numero-ic"><Syringe size={22} /></span><div><strong>Vacinas em dia</strong><span>Alerta antes de cada dose.</span></div></div>
            <div className="numero"><span className="numero-ic"><QrCode size={22} /></span><div><strong>QR Code</strong><span>Sem o profissional baixar nada.</span></div></div>
            <div className="numero"><span className="numero-ic"><FileText size={22} /></span><div><strong>PDF</strong><span>Para viagens e hotéis.</span></div></div>
          </div>
        </div>
      </section>
      <ComoFunciona />
      <BlocoModulos />
      <Veterinarios />
      <Denuncia />
      <Baixar config={config} />
      <Fim config={config} />
    </>
  );
}

// ═══ APP EM DESTAQUE — o celular com o app, lojas no topo ═══════════════════════════════════════════════════════════
export function HomeApp({ config }: P) {
  return (
    <>
      <section className="pg-app" id="inicio">
        <div className="container pg-app-in">
          <div>
            <span className="eyebrow">O gestor da vida do seu pet</span>
            <h1>Vacinas, saúde e <span className="g">tudo do seu pet</span> no celular.</h1>
            <p>Carteira digital validada pelo veterinário, QR Code para a clínica, remédios na hora certa e ajuda para achar pets perdidos. Grátis para 1 pet.</p>
            <div className="pg-lojas" id="baixar"><Lojas config={config} /></div>
            <div className="pg-selos">
              <span><ShieldCheck size={16} /> Validado por profissional</span><span><Lock size={16} /> Dados no seu celular</span><span><PawPrint size={16} /> Cães, gatos e outros</span>
            </div>
          </div>
          <CelularApp />
        </div>
      </section>
      <Recursos />
      <ComoFunciona soft />
      <BlocoModulos soft={false} />
      <Veterinarios />
      <Denuncia />
      <Fim config={config} />
    </>
  );
}

// ═══ SERVIÇOS — módulos e preços primeiro ═══════════════════════════════════════════════════════════════════════════
const PARCEIROS = [
  { icone: <HeartHandshake size={22} />, titulo: "Plano de saúde", texto: "Consultas, exames e cirurgias com rede credenciada." },
  { icone: <Stethoscope size={22} />, titulo: "Telemedicina 24h", texto: "Fale com um veterinário pelo celular, a qualquer hora." },
  { icone: <ShieldCheck size={22} />, titulo: "Seguro", texto: "Acidentes, responsabilidade civil e mais tranquilidade." },
  { icone: <PawPrint size={22} />, titulo: "Despedida", texto: "Apoio e serviço funeral, quando chegar a hora." },
];
export function HomeServicos({ config }: P) {
  return (
    <>
      <section className="pg-serv-topo" id="inicio">
        <div className="container">
          <span className="eyebrow">Grátis para começar</span>
          <h1>Pague só pelo que <span className="g">o seu pet precisa.</span></h1>
          <p>1 pet e as vacinas de graça, para sempre. Backup na nuvem, mais pets, saúde completa e serviços de parceiros quando fizer sentido.</p>
          <div className="pg-serv-acoes">
            <Link href="#modulos" className="btn btn-primary">Ver módulos e preços <ChevronRight size={18} /></Link>
            <Link href="/loja" className="btn btn-outline"><ShoppingBag size={18} /> Loja</Link>
          </div>
          <div className="pg-comparar">
            <div><b>Grátis</b><ul><li>1 pet</li><li>Carteira de vacinas com lembretes</li><li>QR Code para a clínica</li><li>Pets perdidos e Pet Denúncia</li></ul></div>
            <div className="destaque"><b>Assinante</b><ul><li>Backup na nuvem e celular novo</li><li>Mais pets, saúde, remédios e agenda</li><li>PDF completo e passaporte</li><li>Pontos e o Clube PetGo</li></ul></div>
          </div>
        </div>
      </section>
      <BlocoModulos soft={false} titulo={<>Módulos e <span className="destaque">preços</span></>} />
      <section className="section soft" id="parceiros">
        <div className="container">
          <div className="section-head"><div><div className="eyebrow">Serviços de parceiros</div><h2>Proteção para <span className="destaque">todas as fases</span></h2></div><p>Contrate pelo app com as condições do PetGo360.</p></div>
          <div className="pg-recursos">{PARCEIROS.map((r) => <Link key={r.titulo} href="/loja" className="pg-recurso"><span className="pg-recurso-ic">{r.icone}</span><b>{r.titulo}</b><p>{r.texto}</p></Link>)}</div>
        </div>
      </section>
      <Veterinarios />
      <ComoFunciona soft />
      <Denuncia />
      <Baixar config={config} />
      <Fim config={config} />
    </>
  );
}

// ═══ COMUNIDADE — o lado solidário em destaque ══════════════════════════════════════════════════════════════════════
const SOLIDARIO = [
  { href: "/perdidos", img: "/images/secoes/perdidos.jpg", titulo: "Pets perdidos e encontrados", texto: "Grátis para todos. Reconhecimento pela foto avisa o tutor na hora.", acao: "Perdi / achei um pet" },
  { href: "/denuncia", img: "/images/secoes/denuncia.jpg", titulo: "Pet Denúncia", texto: "Sua voz na proteção dos animais. Anônimo, encaminhado ao órgão certo.", acao: "Denunciar maus-tratos" },
  { href: "/guia", img: "/images/secoes/guia.jpg", titulo: "Guia Pet", texto: "Veterinários, pet shops, hotéis e ONGs perto de você.", acao: "Abrir o guia" },
  { href: "/denuncia/ponto", img: "/images/secoes/ponto.jpg", titulo: "ONGs e protetores", texto: "Cadastre a sua instituição e receba as denúncias da sua região.", acao: "Cadastrar" },
];
export function HomeComunidade({ config }: P) {
  return (
    <>
      <section className="pg-com-topo" id="inicio">
        <div className="container">
          <span className="eyebrow">Juntos pelos pets</span>
          <h1>Uma rede que <span className="g">protege os animais.</span></h1>
          <p>Achar um pet perdido, denunciar maus-tratos e encontrar quem cuida — de graça, para qualquer pessoa, mesmo sem o app.</p>
          <div className="pg-serv-acoes">
            <Link href="/perdidos" className="btn btn-primary"><Search size={18} /> Pets perdidos</Link>
            <Link href="/denuncia" className="btn btn-red"><ShieldAlert size={18} /> Denunciar</Link>
            <Link href="#baixar" className="btn btn-outline"><Download size={18} /> Baixar o app</Link>
          </div>
        </div>
      </section>
      <section className="section" id="denuncia">
        <div className="container pg-solidario">
          {SOLIDARIO.map((s) => (
            <Link key={s.href} href={s.href} className="pg-sol" style={{ ["--img" as any]: `url('${s.img}')` }}>
              <div><b>{s.titulo}</b><p>{s.texto}</p><span>{s.acao} <ChevronRight size={16} /></span></div>
            </Link>
          ))}
        </div>
      </section>
      <Recursos />
      <ComoFunciona soft />
      <BlocoModulos soft={false} />
      <Veterinarios />
      <Baixar config={config} />
      <Fim config={config} />
    </>
  );
}

// ═══ MENU LATERAL — painel de aplicativo (a barra é da moldura) ══════════════════════════════════════════════════════
const ATALHOS = [
  { href: "#baixar", icone: <Download size={22} />, cor: "#6b46c1", titulo: "Baixar o app" },
  { href: "#modulos", icone: <ShoppingBag size={22} />, cor: "#06b197", titulo: "Módulos e preços" },
  { href: "#veterinarios", icone: <QrCode size={22} />, cor: "#ea534a", titulo: "Sou veterinário" },
  { href: "/perdidos", icone: <Search size={22} />, cor: "#f97316", titulo: "Pets perdidos" },
  { href: "/denuncia", icone: <ShieldAlert size={22} />, cor: "#d92d3a", titulo: "Pet Denúncia" },
  { href: "/guia", icone: <MapPin size={22} />, cor: "#0284c7", titulo: "Guia Pet" },
];
function Atalhos() {
  return (
    <div className="pg-atalhos">
      {ATALHOS.map((a) => <Link key={a.titulo} href={a.href} style={{ ["--c" as any]: a.cor }}><b>{a.titulo}</b><span>{a.icone}</span></Link>)}
    </div>
  );
}
export function HomeLateral({ config }: P) {
  return (
    <>
      <div className="container pg-lat" id="inicio">
        <section className="pg-lat-boasvindas">
          <div>
            <span className="eyebrow">Olá! Como está o seu pet hoje?</span>
            <h1>O passaporte de saúde <span className="g">do seu pet.</span></h1>
            <p>Vacinas, QR Code para a clínica, remédios e a família do pet — grátis para 1 pet.</p>
            <div className="pg-lojas" id="baixar"><Lojas config={config} /></div>
          </div>
          <CelularApp className="pg-cel-pequeno" />
        </section>
        <Atalhos />
      </div>
      <BlocoModulos soft={false} />
      <Veterinarios />
      <ComoFunciona soft />
      <Denuncia />
      <Fim config={config} />
    </>
  );
}

// ═══ TELA DIVIDIDA — o lado que rola (o celular e a chamada ficam no painel da moldura) ═════════════════════════════
export function HomeDividida({ config }: P) {
  return (
    <>
      <section className="section" id="inicio">
        <div className="container">
          <div className="section-head"><div><div className="eyebrow">Comece por aqui</div><h2>O que você <span className="destaque">procura?</span></h2></div></div>
          <Atalhos />
        </div>
      </section>
      <Recursos titulo={false} />
      <BlocoModulos />
      <Veterinarios />
      <ComoFunciona soft />
      <Denuncia />
      <Baixar config={config} />
      <Fim config={config} />
    </>
  );
}

// ═══ MOSAICO — blocos de tamanhos diferentes ═════════════════════════════════════════════════════════════════════════
export function HomeMosaico({ config }: P) {
  return (
    <>
      <div className="container pg-mos" id="inicio">
        <Link href="#baixar" className="pg-mos-b pg-mos-app">
          <div><span className="eyebrow">Grátis para 1 pet</span><h1>O passaporte de saúde <span className="g">do seu pet.</span></h1><span className="pg-mos-seta">Baixar o app <ChevronRight size={18} /></span></div>
          <CelularApp className="pg-cel-pequeno" />
        </Link>
        <Link href="#veterinarios" className="pg-mos-b pg-mos-qr"><QrCode size={30} /><b>QR Code</b><span>A carteira abre no celular do veterinário.</span></Link>
        <Link href="#como-funciona" className="pg-mos-b pg-mos-vac"><Syringe size={30} /><b>Vacinas em dia</b><span>Aviso antes de cada dose.</span></Link>
        <Link href="/perdidos" className="pg-mos-b pg-mos-img" style={{ ["--img" as any]: "url('/images/secoes/perdidos.jpg')" }}><div><small>Grátis para todos</small><b>Pets perdidos</b></div></Link>
        <Link href="/denuncia" className="pg-mos-b pg-mos-img pg-mos-largo" style={{ ["--img" as any]: "url('/images/secoes/denuncia.jpg')" }}><div><small>Anônimo</small><b>Pet Denúncia — sua voz na proteção dos animais</b></div></Link>
        <Link href="#modulos" className="pg-mos-b pg-mos-cor"><CalendarClock size={28} /><b>Módulos e preços</b><span>Pague só pelo que usar.</span></Link>
        <Link href="/guia" className="pg-mos-b"><MapPin size={28} /><b>Guia Pet</b><span>Vets, pet shops e ONGs.</span></Link>
        <Link href="/loja" className="pg-mos-b"><ShoppingBag size={28} /><b>Loja</b><span>Backup, Clube e serviços.</span></Link>
        <Link href="/parceiro" className="pg-mos-b"><BookOpen size={28} /><b>Portal do Parceiro</b><span>Cobranças, cupons e repasses.</span></Link>
      </div>
      <BlocoModulos />
      <Veterinarios />
      <ComoFunciona soft />
      <Denuncia />
      <Baixar config={config} />
      <Fim config={config} />
    </>
  );
}
