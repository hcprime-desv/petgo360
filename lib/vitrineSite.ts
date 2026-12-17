// ADAPTADOR DA VITRINE (kit dos 9 layouts — packages/layout/src/sites/vitrine) do PetGo360: o CONTEÚDO dos layouts vem da
// Configuração do site (topo PT · EN · ES e fundo), das páginas do /admin e dos blocos da página inicial de sempre
// (components/home — o layout Clássico continua sendo ela). TS puro.
import { bannerVitrine, ordenarMenuFixo, textosDaPagina, type Acao, type Cartao, type ConteudoVitrine, type Idioma, type ListaVitrine } from "@/lib/vitrine/vitrine";
import { LINKS_MENU } from "@/lib/menuSite";
import type { ConfigSite, PaginaSite } from "@/lib/site";

export const BANNER_VITRINE = "/images/hero-bg.jpg";
export type FonteVitrine = { config: ConfigSite; paginas: PaginaSite[] };

/** Textos padrão do topo (os mesmos do Clássico; o /admin → Configuração → Página inicial troca, nas 3 línguas). */
export const TOPO_PADRAO = {
  chamada: "Carteira de vacinação digital",
  titulo: "O passaporte de saúde *do seu pet.*",
  resumo: "Nunca mais perca a carteirinha de papel. Vacinas, saúde e alimentação no celular, para mostrar em qualquer clínica ou pet shop pelo QR Code.",
};

const PASSOS = [
  { titulo: "Cadastre seu pet", texto: "Raça, peso, microchip, alergias. Grátis para 1 pet." },
  { titulo: "Registre as vacinas", texto: "Data, lote e próxima dose. O app avisa antes de vencer." },
  { titulo: "Mostre o QR Code", texto: "Na clínica ou no pet shop, o profissional abre a carteira no celular dele." },
  { titulo: "Ele valida na hora", texto: "O veterinário registra a vacina e você recebe o aviso: “Validado por profissional”." },
];

export function conteudoVitrine({ config: k, paginas }: FonteVitrine, idioma: Idioma = "pt"): ConteudoVitrine {
  const T = textosDaPagina(k.paginasFixas, "inicio", idioma);
  const topo = bannerVitrine(k.fundoTopo?.tipo && k.fundoTopo.tipo !== "padrao" ? k.fundoTopo : undefined, BANNER_VITRINE);
  const zap = k.whatsapp.replace(/\D/g, "").replace(/^55/, "");
  const contato: Acao | undefined = zap ? { rotulo: "WhatsApp", sub: k.whatsapp, href: `https://wa.me/55${zap}`, icone: "message-circle" }
    : k.telefone ? { rotulo: k.telefone, href: `tel:${k.telefone.replace(/[^\d+]/g, "")}`, icone: "phone" } : undefined;
  const listas: ListaVitrine[] = [
    { id: "servicos", chamada: "Para todos", titulo: "Serviços do PetGo360", href: "/guia", itens: [
      { titulo: "Guia Pet", texto: "Veterinários, pet shops, hotéis e passeadores perto de você.", icone: "map-pin", href: "/guia", imagem: "/images/secoes/guia.jpg" },
      { titulo: "Pets perdidos e encontrados", texto: "Reconhecimento pela foto: avisamos o tutor e quem encontrou.", icone: "search", href: "/perdidos", imagem: "/images/secoes/perdidos.jpg" },
      { titulo: "Pet Denúncia", texto: "Sua voz na proteção dos animais — denúncia anônima de maus-tratos.", icone: "shield", href: "/denuncia", imagem: "/images/secoes/denuncia.jpg" },
      { titulo: "Loja PetGo360", texto: "Backup na nuvem, Clube PetGo e serviços dos parceiros.", icone: "shopping-bag", href: "/loja", imagem: "/images/secoes/loja.jpg" },
    ] },
    { id: "profissionais", chamada: "Profissionais", titulo: "Veterinários, pet shops e parceiros", href: "/#veterinarios", itens: [
      { titulo: "Sou veterinário", texto: "Abra a carteira pelo QR, sem baixar nada, e valide as vacinas.", icone: "stethoscope", href: "/#veterinarios" },
      { titulo: "Portal do Parceiro", texto: "Cobranças pelo app, cupons, extrato e repasses.", icone: "handshake", href: "/parceiro", imagem: "/images/secoes/parceiro.jpg" },
      { titulo: "ONGs e instituições", texto: "Cadastre o seu ponto para receber denúncias da sua região.", icone: "heart", href: "/denuncia/ponto", imagem: "/images/secoes/ponto.jpg" },
    ] },
  ];
  const legais = paginas.filter((p) => p.titulo);
  if (legais.length) listas.push({ id: "paginas", chamada: "Institucional", titulo: "Saiba mais", itens: legais.map((p) => ({ titulo: p.titulo, texto: p.resumo, icone: "file-text", href: `/${p.slug}` })) });
  return {
    idioma, nome: k.nomeSite, slogan: k.slogan || undefined,
    topo: {
      chamada: T.chamada ?? TOPO_PADRAO.chamada, titulo: T.titulo ?? TOPO_PADRAO.titulo, resumo: T.resumo ?? TOPO_PADRAO.resumo,
      banner: topo.css, credito: topo.credito || undefined, ajuste: topo.ajuste,
    },
    acoes: [
      { rotulo: "Baixar o app", sub: "grátis para 1 pet", href: "/#baixar", icone: "smartphone" },
      { rotulo: "Sou veterinário", sub: "como funciona o QR", href: "/#veterinarios", icone: "stethoscope" },
    ],
    contato,
    atalhos: [
      { titulo: "Baixar o app", texto: "Grátis para 1 pet com as vacinas.", icone: "smartphone", href: "/#baixar" },
      { titulo: "Como funciona", texto: "Do cadastro ao QR validado.", icone: "qr-code", href: "/#como-funciona" },
      { titulo: "Módulos e preços", texto: "Ligue só o que precisar.", icone: "layers", href: "/#modulos" },
      { titulo: "Para veterinários", texto: "A carteira abre no seu celular.", icone: "stethoscope", href: "/#veterinarios" },
      { titulo: "Guia Pet", texto: "Clínicas, pet shops e serviços.", icone: "map-pin", href: "/guia" },
      { titulo: "Pets perdidos", texto: "Perdeu ou encontrou um pet?", icone: "search", href: "/perdidos" },
      { titulo: "Pet Denúncia", texto: "Denúncia anônima de maus-tratos.", icone: "shield", href: "/denuncia" },
      { titulo: "Loja", texto: "Backup, Clube e serviços.", icone: "shopping-bag", href: "/loja" },
    ],
    numeros: [
      { valor: "1 pet", rotulo: "grátis, com as vacinas", icone: "paw" }, { valor: "10 min", rotulo: "de QR para o veterinário abrir", icone: "qr-code" },
      { valor: "PDF", rotulo: "da carteira para viagens e hotéis", icone: "file-text" }, { valor: "LGPD", rotulo: "dados no seu celular", icone: "lock" },
    ],
    garantias: [
      { titulo: "Dados no seu celular", texto: "A carteira fica no aparelho; o backup na nuvem é opcional.", icone: "smartphone" },
      { titulo: "Validado por profissional", texto: "O veterinário registra a vacina pelo QR e você recebe o aviso.", icone: "check-circle" },
      { titulo: "Anonimato na denúncia", texto: "Quem denuncia maus-tratos nunca é exposto.", icone: "shield-check" },
      { titulo: "LGPD", texto: "Você decide o que compartilha e por quanto tempo.", icone: "lock" },
    ],
    sobre: { chamada: "O PetGo360", titulo: "O gestor da vida do seu pet", textos: [
      "Vacinas, remédios, agenda, peso e o passaporte do pet num lugar só — grátis para 1 pet com as vacinas; o resto você liga quando precisar.",
      "E um lado solidário aberto a todos: pets perdidos e encontrados, Guia Pet e a Pet Denúncia — sua voz na proteção dos animais.",
    ] },
    listas,
    passos: PASSOS,
    canais: [
      contato && { titulo: contato.rotulo, texto: contato.sub, icone: contato.icone, href: contato.href },
      k.chatAtivo && { titulo: "Chat do site", texto: "Atendimento na hora", icone: "headset", href: "#chat" },
      k.email && { titulo: "E-mail", texto: k.email, icone: "mail", href: `mailto:${k.email}` },
      { titulo: "Contato", texto: "Formulário", icone: "send", href: "/#contato" },
    ].filter(Boolean) as Cartao[],
    cta: { chamada: "Baixe agora", titulo: "O passaporte de saúde do seu pet", texto: "Grátis para 1 pet com as vacinas. Disponível no Google Play e na App Store." },
  };
}

/** Itens do menu para as molduras próprias dos layouts (os grupos entram soltos, com o nome do grupo). */
export function menuVitrine({ config }: FonteVitrine) {
  return ordenarMenuFixo(LINKS_MENU, config.menuItens)
    .flatMap((l) => (l.filhos ? l.filhos.map((f) => ({ rotulo: f.rotulo, href: f.href, grupo: l.rotulo })) : [{ rotulo: l.rotulo, href: l.href }]));
}
