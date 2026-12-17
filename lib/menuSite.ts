import { ordenarMenuFixo } from "@/lib/vitrine/vitrine";

// Itens do topo do PetGo360. Quais aparecem e a ORDEM = /admin → Configuração do site → Menu do site (campo menu_itens; kit
// vitrine — os mesmos ids em lib/admin/configSite.ts). Grupo (filhos) = submenu no topo de sempre; nas molduras próprias dos
// layouts (Menu lateral, Tela dividida, Mosaico, Jornal) os filhos entram soltos, com o nome do grupo.
export type ItemMenu = { id: string; href: string; rotulo: string; filhos?: { href: string; rotulo: string }[] };
export const LINKS_MENU: ItemMenu[] = [
  { id: "inicio", href: "/#inicio", rotulo: "Início" },
  { id: "como-funciona", href: "/#como-funciona", rotulo: "Como funciona" },
  { id: "modulos", href: "/#modulos", rotulo: "Módulos e serviços" },
  { id: "veterinarios", href: "/#veterinarios", rotulo: "Para veterinários" },
  { id: "guia", href: "/guia", rotulo: "Guia Pet" },
  { id: "loja", href: "/loja", rotulo: "Loja" },
  { id: "perdidos", href: "/perdidos", rotulo: "Pets perdidos" },
  // DENÚNCIA (dono, 18/11/2026): menu com o formulário, a central dos pontos e o cadastro de ONGs/instituições
  { id: "denuncia", href: "/denuncia", rotulo: "Denúncia", filhos: [
    { href: "/denuncia", rotulo: "Denunciar maus-tratos" },
    { href: "/denuncia/ponto", rotulo: "Cadastro de ONG/Instituições" },
  ] },
  { id: "contato", href: "/#contato", rotulo: "Contato" },
  // RESTRITO (dono, 17/12/2026 — como no Portal 181): o /admin e a Central de denúncias dos pontos (ONG, órgão, protetor)
  { id: "restrito", href: "/admin", rotulo: "Restrito", filhos: [
    { href: "/admin", rotulo: "Admin" },
    { href: "/denuncia/central", rotulo: "Central de denúncias" },
  ] },
];
export const linksDoMenu = (salvo: unknown) => ordenarMenuFixo(LINKS_MENU, salvo);
