// CONFIGURAÇÃO DO SITE EM ABAS (kit vitrine — /admin → Configuração do site) do PetGo360: em que aba fica cada campo do cadastro
// "configuracao" (lib/admin/site.tsx), as PÁGINAS FIXAS (cabeçalho com textos PT · EN · ES e fundo — components/site/
// CabecalhoPagina.tsx) e o MENU FIXO (os itens do topo estão no código — lib/menuSite.ts; aqui se escolhe quais aparecem e a ordem).
import type { ConfigSite } from "@/lib/vitrine/vitrine";

export const CONFIG_SITE: ConfigSite = {
  abas: [
    { id: "identidade", nome: "Identidade e contato", campos: ["nome_site", "slogan", "url_site", "status", "email", "telefone", "whatsapp"] },
    { id: "cores", nome: "Tema", campos: ["tema_site", "tema_botao"] },
    { id: "inicio", nome: "Página inicial", texto: "O topo da página inicial (vale no Clássico e nos layouts do kit): textos em português, inglês e espanhol (em branco = o padrão) e o fundo — imagem, cor sólida ou degradê." },
    { id: "paginas", nome: "Páginas", texto: "O cabeçalho de cada página do site: textos em português, inglês e espanhol (em branco = o padrão) e o fundo." },
    { id: "app", nome: "Aplicativo", campos: ["link_google_play", "link_app_store"] },
    { id: "redes", nome: "Redes e rodapé", campos: ["instagram_url", "facebook_url", "youtube_url", "texto_rodape"] },
    { id: "seo", nome: "Google (SEO)", campos: ["seo_titulo", "seo_descricao"] },
    { id: "chat", nome: "Chat e contato", campos: ["chat_ativo", "chat_titulo", "contato_ativo", "contato_assuntos"] },
    { id: "menu", nome: "Menu do site", texto: "Quais itens aparecem no topo e em que ordem, e a página que abre o site (campanhas: no cadastro de cada página, com o período)." },
  ],
  campoFundoTopo: "fundo_topo", campoPaginasFixas: "paginas_fixas", campoPaginaInicial: "pagina_inicial",
  bannerPadrao: "/images/hero-bg.jpg",
  textosHome: { chamada: "Carteira de vacinação digital", titulo: "O passaporte de saúde *do seu pet.*", resumo: "Nunca mais perca a carteirinha de papel. Vacinas, saúde e alimentação no celular, para mostrar em qualquer clínica ou pet shop pelo QR Code." },
  paginasFixas: [
    { id: "guia", nome: "Guia Pet", imagem: "/images/secoes/guia.jpg", padrao: { chamada: "Grátis · perto de você", titulo: "Guia Pet", resumo: "Tudo do mundo animal num mapa: veterinário, hospital 24 h, pet shop, banho e tosa, hotel e creche, adestrador, farmácia veterinária e ONGs. Clique num lugar para ver o trajeto, o telefone e o horário." } },
    { id: "loja", nome: "Loja", imagem: "/images/secoes/loja.jpg", padrao: { chamada: "Pix · ativa na hora no app", titulo: "Loja PetGo360", resumo: "Backup na nuvem, Clube PetGo, recursos da conta e serviços de parceiros — com a mesma conta do app. Cada compra rende pontos." } },
    { id: "perdidos", nome: "Pets perdidos", imagem: "/images/secoes/perdidos.jpg", padrao: { chamada: "Grátis para todos", titulo: "Pets perdidos e encontrados", resumo: "Viu um destes pets? Avise o tutor. Perdeu ou encontrou um pet? Registre com foto: o reconhecimento compara com os pets procurados e avisa as duas pessoas na hora — também pelo WhatsApp." } },
    { id: "denuncia", nome: "Pet Denúncia", imagem: "/images/secoes/denuncia.jpg", padrao: { chamada: "Anônimo · utilidade pública", titulo: "Pet Denúncia", resumo: "Viu um animal sendo maltratado, abandonado, sem comida ou acorrentado? Denuncie. Não registramos quem denuncia: a nossa central encaminha a denúncia ao órgão competente do seu município — também pelo WhatsApp e pelo app." } },
    { id: "ponto", nome: "Cadastro de ONG/Instituições", imagem: "/images/secoes/ponto.jpg", padrao: { chamada: "Pet Denúncia", titulo: "Receba denúncias da sua região", resumo: "ONGs e protetores independentes podem receber as denúncias de maus-tratos que as pessoas escolherem enviar a vocês — conversar com o denunciante (anônimo) e encaminhar aos órgãos competentes. O cadastro passa pela aprovação da central do PetGo360." } },
    { id: "indicacao", nome: "Indicação (código de parceiro)", imagem: "/images/secoes/indicacao.jpg", padrao: { chamada: "Indicação", titulo: "Você ganhou dias extras no PetGo360", resumo: "O passaporte de saúde do seu pet no celular: carteira de vacinação, lembretes, QR Code para o veterinário e pets perdidos. Baixe o app e use o código no cadastro." } },
    { id: "paginas", nome: "Páginas (padrão)", titulo: false, imagem: "/images/secoes/legal.jpg" },
  ],
  paginasAbertura: [
    { caminho: "/guia", nome: "Guia Pet" }, { caminho: "/loja", nome: "Loja" }, { caminho: "/perdidos", nome: "Pets perdidos" },
    { caminho: "/denuncia", nome: "Pet Denúncia" },
  ],
  menuFixo: { campo: "menu_itens", itens: [
    { id: "inicio", rotulo: "Início" }, { id: "como-funciona", rotulo: "Como funciona" }, { id: "modulos", rotulo: "Módulos e serviços" },
    { id: "veterinarios", rotulo: "Para veterinários" }, { id: "guia", rotulo: "Guia Pet" }, { id: "loja", rotulo: "Loja" },
    { id: "perdidos", rotulo: "Pets perdidos" }, { id: "denuncia", rotulo: "Denúncia" }, { id: "contato", rotulo: "Contato" }, { id: "restrito", rotulo: "Restrito (Admin e Central de denúncias)" },
  ] },
  dinamicas: { colecao: "paginas_site", caminho: (s) => `/${s}`, publicada: (d) => ["publicado", "Publicado", "ativo"].includes(d.status), titulo: "titulo" },
};
