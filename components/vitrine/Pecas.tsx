// CÓPIA gerada por scripts/copiar-vitrine-site.py — NÃO edite aqui: altere em packages/layout/src/sites/vitrine e copie de novo.
// VITRINE — peças comuns dos layouts (ícone por nome, título com *destaque*, foto, cabeçalho das páginas). Servidor e navegador.
// Cópia do kit (packages/layout/src/sites/vitrine) — copiar-vitrine-site.py.
import {
  Award, BarChart3, BookOpen, Bot, Briefcase, Building2, Bus, CalendarDays, Car, CheckCircle2, ClipboardCheck, Clock, Cloud, CreditCard, Eye,
  Factory, FileSearch, FileText, Gift, Globe, GraduationCap, Handshake, Headset, Heart, HeartPulse, HelpCircle, Home, Hospital, Landmark,
  Layers, Leaf, LayoutGrid, Lock, Mail, Map, MapPin, Megaphone, MessageCircle, Monitor, PawPrint, Phone, PieChart, QrCode, Recycle, Rocket,
  Scale, ScanSearch, School, Search, Send, Server, Settings, Shield, ShieldCheck, Ship, ShoppingBag, Siren, Smartphone, Sparkles, Spade,
  Star, Stethoscope, Trophy, Truck, User, UserSearch, Users, Wallet, WifiOff, Zap, type LucideIcon,
} from "lucide-react";
import type { Fundo } from "@/lib/admin/tipos";
import { estiloCabecalho } from "@/lib/vitrine/vitrine";

const MAPA: Record<string, LucideIcon> = {
  award: Award, "bar-chart": BarChart3, book: BookOpen, "book-open": BookOpen, bot: Bot, briefcase: Briefcase, building: Building2, bus: Bus,
  calendar: CalendarDays, car: Car, "check-circle": CheckCircle2, "clipboard-check": ClipboardCheck, clock: Clock, cloud: Cloud,
  "credit-card": CreditCard, eye: Eye, factory: Factory, "file-search": FileSearch, "file-text": FileText, gift: Gift, globe: Globe,
  "graduation-cap": GraduationCap, handshake: Handshake, headset: Headset, heart: Heart, "heart-pulse": HeartPulse, help: HelpCircle,
  home: Home, hospital: Hospital, landmark: Landmark, layers: Layers, leaf: Leaf, grid: LayoutGrid, lock: Lock, mail: Mail, map: Map,
  "map-pin": MapPin, megaphone: Megaphone, "message-circle": MessageCircle, chat: MessageCircle, whatsapp: MessageCircle, monitor: Monitor,
  paw: PawPrint, "paw-print": PawPrint, phone: Phone, "pie-chart": PieChart, qr: QrCode, "qr-code": QrCode, recycle: Recycle, rocket: Rocket,
  scale: Scale, "scan-search": ScanSearch, school: School, search: Search, send: Send, server: Server, settings: Settings, shield: Shield,
  "shield-check": ShieldCheck, ship: Ship, "shopping-bag": ShoppingBag, siren: Siren, smartphone: Smartphone, sparkles: Sparkles, spade: Spade,
  star: Star, stethoscope: Stethoscope, trophy: Trophy, truck: Truck, user: User, "user-search": UserSearch, users: Users, wallet: Wallet,
  "wifi-off": WifiOff, zap: Zap,
};

export function IconeVitrine({ nome, tamanho = 22 }: { nome?: string; tamanho?: number }) {
  const I = MAPA[(nome || "").trim().toLowerCase()] ?? Sparkles;
  return <I size={tamanho} aria-hidden />;
}

/** Título escrito no /admin: o trecho entre *asteriscos* sai em destaque; uma quebra de linha vira quebra no título. */
export function TituloDestaque({ texto }: { texto: string }) {
  return (
    <>
      {texto.split("\n").map((linha, i) => (
        <span key={i}>
          {i > 0 && <br />}
          {linha.split(/(\*[^*]+\*)/).map((p, k) => (/^\*[^*]+\*$/.test(p) ? <span key={k} className="ml-destaque">{p.slice(1, -1)}</span> : <span key={k}>{p}</span>))}
        </span>
      ))}
    </>
  );
}

export function FotoVitrine({ src, alt, className, icone = "image" }: { src?: string | null; alt: string; className?: string; icone?: string }) {
  // eslint-disable-next-line @next/next/no-img-element
  return src ? <img className={className} src={src} alt={alt} loading="lazy" /> : <span className={`hm-sem-foto ${className ?? ""}`}><IconeVitrine nome={icone} tamanho={30} /></span>;
}

/** CABEÇALHO de página (fixa ou dinâmica) com o FUNDO da Configuração: imagem (com o véu do site), cor ou degradê. Classes do
 *  site padrão (.pagina-cab). */
export function CabecalhoVitrine({ titulo, chamada, resumo, fundo, imagemPadrao, children }: {
  titulo: string; chamada?: string; resumo?: string; fundo?: Fundo; imagemPadrao?: string | null; children?: React.ReactNode;
}) {
  const e = estiloCabecalho(fundo, imagemPadrao ?? null);
  const classe = ["pagina-cab", e.css ? "com-imagem" : "", e.liso ? `fundo-liso ${e.escuro ? "letras-claras" : "letras-escuras"}` : ""].filter(Boolean).join(" ");
  return (
    <section className={classe} style={e.css ? ({ ["--cab-img" as any]: e.css, position: "relative", ...(e.ajuste ?? {}) } as React.CSSProperties) : undefined} data-ajuste={e.ajuste ? "" : undefined}>
      <div className="container">
        {chamada && <div className="eyebrow">{chamada}</div>}
        {titulo && <h1>{titulo}</h1>}
        {resumo && <p>{resumo}</p>}
        {children}
      </div>
      {e.credito ? <small className="cab-credito">{e.credito}</small> : null}
    </section>
  );
}
