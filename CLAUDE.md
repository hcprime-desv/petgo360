# PetGo360 — site público (modelo novo, 06/11/2026)

Site do app **PetGo360 — o passaporte de saúde do pet / gestor da vida do pet**
(Next.js 15, App Router). O antigo site do marketplace PetHub360 (vitrine,
parceiros, clube, pagamento) foi REMOVIDO: o produto atual virou o PetVet
(`sites/petvet`), e o nome PetGo360 passou para este novo produto.

## Páginas
- `/` — apresentação (layout do site padrão p2pcorp: hero, como funciona,
  módulos com preços ao vivo de `modulos_app`, veterinários, baixar o app).
- `/c/<token>` — **página do profissional pelo QR Code do app** (sem login,
  sem app): lê a CÓPIA temporária da carteira gravada no acesso
  (`acessos_carteiras_pets.copia`, porque os dados do pet ficam no celular do
  tutor), abre o acesso (10 min para abrir; 1 h liberado) e grava o que o
  profissional registrar/validar em `registros_profissionais` (caixa de
  entrada que o app importa) + `notificacoes` para o tutor.
- `/perdidos` — **Pets perdidos e encontrados** (grátis, 11/11/2026): lista em tempo real (abas Perdidos/Encontrados,
  busca), "Perdi meu pet", "Encontrei um pet" e "Vi este pet" (`components/site/PetsPerdidos.tsx`; regras em
  `lib/compartilhado/achados.ts`). Grava `pets_ocorrencias` + `pets_ocorrencias_contatos` (canal "site"); o telefone NUNCA
  aparece no site. O reconhecimento da foto e os avisos são do back-end petall360.
- `/p/<token>` — **QR permanente do PASSAPORTE DO PET** (11/11/2026): só a identificação (foto, nome, espécie/raça, nº) de
  `passaportes_publicos` e "Encontrei este pet" → `passaportes_avisos` (o back-end petall360 avisa o tutor no app e no WhatsApp).
  Nada de saúde nem telefone (`components/PassaportePublico.tsx`).
- `/privacidade` e `/termos-de-uso` — das Páginas do painel (status
  Publicado); sem texto lá, vale `lib/textosLegais.ts` (revisar com o
  jurídico antes de publicar nas lojas).

## Funções comuns dos sites (11/11/2026, padrão p2pcorp)
- `/admin` = kit do monorepo (`python scripts/copiar-admin-site.py petgo`; NÃO editar `lib/admin/*` nem
  `components/admin/*` aqui, menos `lib/admin/site.tsx` e as telas DO SITE `components/admin/{PainelPetgo,Relatorios,Carga}.tsx`). Login = `usuarios` do tenant (adm.petgo360 /
  petgo360@p2pcorp.com.br). Cadastros com as MESMAS coleções do admsite360: `configuracoes_site` (tema, contatos,
  redes, links das lojas, SEO, chat, formulário), `paginas_site` (o `/[slug]` também lê a antiga `paginas`),
  `perguntas_frequentes`, `avisos_site`, `leads_site` (Interessados), Usuários e Grupos.
- **/admin IGUAL AO DO PORTAL 181 (dono, 16–17/12/2026)**: Configuração do site em ABAS (kit vitrine — `lib/admin/configSite.ts`:
  identidade, tema, página inicial com textos PT·EN·ES e fundo, PÁGINAS fixas com cabeçalho/fundo — guia, loja, perdidos, denúncia,
  ponto, indicação e as do /admin —, app, redes, SEO, chat, MENU com marcar/ordenar e página de abertura; botão "Restaurar o modelo
  padrão"), Páginas com chamada/resumo/fundo e CAMPANHA (abre o site no período), Relatórios (audiência 24 h/7/30 dias, conteúdo,
  interessados por tipo/situação/mês), Carga de dados de teste (`_cargaTeste`, sem tocar nos textos legais) e a AUDIÊNCIA no Painel
  (`lib/audiencia.ts` + `components/public/AudienciaTracker.tsx`: `audienciaSessoes`/`audienciaContadores`, só contagens; funil da
  Pet Denúncia iniciada/registrada). Permissões novas `menu.site.relatorios` e `menu.site.carga`.
- **LAYOUTS = 9 do kit vitrine + 3 do PetGo** (dono, 16/12/2026): `lib/layoutsHome.ts` (`LAYOUTS_PETGO`: App em destaque, Serviços,
  Comunidade — topo de sempre, página em `components/home/LayoutsPetgo.tsx`). Clássico = a página de sempre (`HomeClassico`, topo
  ligado à Configuração → Página inicial). Moldura = `components/MolduraSite.tsx` (kit), adaptador `lib/vitrineSite.ts`, menu do topo
  `lib/menuSite.ts`, cabeçalhos `components/site/CabecalhoPagina.tsx`. Imagem PADRÃO do topo = o cão com o gato do antigo PetHub360
  (`public/images/hero-bg.jpg`, dono 17/12/2026); "Baixar o app" e o cartão Vacinas/QR/PDF em degradê LARANJA.
- Público: `lib/site.ts` (servidor + regras) e `lib/siteAoVivo.ts` (hooks do navegador); `components/site/`
  Avisos (faixa/janela), Perguntas, Contato (→ leads_site) e ChatSite.
- Chat = MOTOR do WhatsApp (`python scripts/copiar-chat-site.py petgo` → `components/chat/`), ligado por
  `NEXT_PUBLIC_CHAT_PATH=dados/PETGO360` (back-end petall360 atende o canal site); sem ela o chat não aparece.
- Tema: `python scripts/aplicar-tema-sites.py petgo`; padrão escuro ou o "Tema do site" da Configuração.
- Repositório: https://github.com/hcprime-desv/petgo360.git (`bash scripts/publicar-site.sh petgo <url> "msg" --enviar`).

## Regras e dados
- Regras em `lib/compartilhado/` = CÓPIA do painel (`apps/petgo360/shared/
  compartilhado`, `npm run sync:app` lá) — não editar aqui.
- Tenant: `NEXT_PUBLIC_PETHUB_PATH` no `.env.local` (nome antigo mantido para
  não quebrar o deploy; valor `PETGO360`).
- Datas sempre em milissegundos (`lib/firebase/gen.ts` converte).

## Layout
`app/globals.css` = CSS do `sites/p2pcorp` copiado + "Complemento PetGo360"
no fim (cor verde-azulado #0f766e, laranja de destaque, página do vet).
Logos: `python scripts/gerar-marca.py petgo360` (raiz do core360) gera em
`apps/petgo360/public/assets/images`; copiar `logo-petgo360.png`,
`logo-petgo360-claro.png` (→ `-branco`) e `simbolo-petgo360.png` para
`public/images/`.

## Build
`pnpm build` / `pnpm start` (Node, `output: "standalone"`). O `next build`
não confere tipos (`typescript.ignoreBuildErrors`, erro falso de React 18×19
no monorepo); tipos pelo `pnpm typecheck`. Publicação: repositório próprio
(`bash scripts/publicar-site.sh petgo <url> "msg" --enviar` na raiz).

## Layouts, visual e fontes (white-label, dono 01/12/2026)
/admin → Modelos e fontes. LAYOUT DO SITE (`lib/layoutsHome.ts`, campo `layout_home` da `configuracoes_site`) vale em todas as
páginas públicas: Clássico, App em destaque, Serviços e Comunidade usam o topo de sempre; Menu lateral, Tela dividida e Mosaico
têm a navegação própria (`components/MolduraSite.tsx`, que o `app/(public)/layout.tsx` usa). Página inicial de cada um =
`components/home/LayoutsPetgo.tsx` com os blocos de `components/home/Blocos.tsx` (as âncoras do menu ficam em todos). Estilos
`app/modelos.css` (molduras = as do Portal 181 + pg-*). Visual padrão = "Padrão Pets". Capturas em `documentacao/modelos-site/`.
Rodar o dev SEMPRE pelo PowerShell a partir de `D:\…` (pelo Git Bash, com `d:` minúsculo, o Next carrega duas vezes e dá
"invariant expected layout router to be mounted").
