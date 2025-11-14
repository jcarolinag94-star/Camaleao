Entre Linhas e Silêncios — Fullstack Starter Package

Conteúdo:
- backend-node/: API Node.js + Express + MongoDB (auth JWT, posts, proteção +18)
- frontend-static/: Protótipo front-end que consome a API
- wordpress-theme/: Tema WordPress básico (skeleton) + recomendações

Rápido passo a passo (desenvolvimento local):
1) Backend
- Instale Node.js >=16
- cd backend-node
- npm install
- copie .env.example para .env e ajuste MONGO_URI e JWT_SECRET
- npm run dev
- Backend disponível em http://localhost:4000

2) Frontend
- abra frontend-static/index.html em navegador
- ou use um servidor estático (Live Server, serve, etc.)
- configure localStorage.setItem('API_URL', 'http://localhost:4000') se necessário

3) Deploy
- Frontend estático: Netlify / Vercel (arraste a pasta frontend-static)
- Backend: Render / Railway / Heroku / DigitalOcean App Platform
- Banco de dados: MongoDB Atlas (crie cluster gratuito e aponte MONGO_URI)

4) Integração de pagamentos (Stripe exemplo)
- No backend: instale stripe e crie endpoints para Checkout ou Subscriptions
- Use Stripe Checkout para vender assinaturas: https://stripe.com/docs/billing/subscriptions/checkout

Segurança:
- Valide e sanitize conteúdo para evitar XSS
- Proteja endpoints +18 com verificação no cadastro
- Implemente moderação (automática e manual)


---
Novas funcionalidades adicionadas:

A) Stripe: rota POST /api/payments/create-checkout-session — configure STRIPE_SECRET (backend env) e crie um Price ID no Stripe para usar.

B) Deploy: vercel.json (frontend) e render.yaml (backend) adicionados — substitua <YOUR_REPOSITORY_URL> e ajuste variáveis de ambiente no painel de cada serviço.

C) docker-compose.yml criado para orquestrar backend + Mongo localmente. Use `docker-compose up --build`.

D) Magic Link: endpoints /api/magic/request (envia link) e /api/magic/verify (troca token por token de sessão). Configure SMTP via SMTP_HOST, SMTP_USER, SMTP_PASS para envio real.

E) Frontend: checkout.html e magic-verify.html adicionados. Atualize localStorage API_URL para apontar para seu backend.


---
Implementações adicionadas e passos finais (checklist):

1) Webhook Stripe
- Configure STRIPE_SECRET and STRIPE_WEBHOOK_SECRET in .env
- Expose /api/webhooks/stripe-webhook (ensure reachable by Stripe via HTTPS)
- Implement logic in webhook route to grant/revoke subscriptions in DB

2) Moderation
- /api/moderation/check endpoint created. Expand blacklist or integrate Perspective API (Google) or other moderation service.
- Consider implementing manual moderation dashboard to review flagged posts.

3) GitHub Actions
- Workflows created as placeholders. Connect repository to Vercel/Render for automatic deploys.

4) WordPress Headless
- HEADLESS_HELPER.txt contains snippet to expose curated posts via REST API and allow CORS.

5) Security
- Ensure HTTPS, strong JWT_SECRET, and sanitize all inputs.

If você quiser, eu posso agora:
- (I) Escrever o código que atualiza o usuário na DB quando webhook indica pagamento (ex: mark subscription=true)
- (II) Gerar um painel de moderação básico (front-end + rotas) para aprovar/recusar posts
- (III) Criar commits em um repositório Git e simular deploy (preciso do acesso ao seu repositório ou permissões)

Diga quais desses (I, II, III) você quer que eu faça agora.


---
Ações I/II/III concluídas (resumo):

I) Webhook agora marca o usuário como assinante quando Stripe envia 'invoice.payment_succeeded' e tenta encontrar o usuário pelo email do cliente (customer_email). Ajuste conforme seu fluxo de criação de clientes no Stripe.

II) Painel de moderação básico criado:
 - Endpoint backend: /api/moderation_admin/flagged (GET), /approve/:id (POST), /reject/:id (POST)
 - Frontend: frontend-static/admin/moderation.html (requere token x-auth-token para autenticação)

III) Preparação para Git + Deploy automático:
 - scripts/create_repo.sh criado para inicializar e empurrar para um repositório remoto (você precisa fornecer a URL remota e permissões).
 - GitHub Actions já incluídos (.github/workflows) como placeholders; conecte seu repositório ao Vercel/Render para deploy automático.
 - Eu não posso criar repositórios em sua conta sem acesso. Se você me der a URL do repositório ou permissões, eu posso gerar commits e sugerir os passos automatizados para deploy.

Data: 2025-11-04T23:26:28.341771 UTC

Se quiser, agora posso:
 - (I.a) Ajustar o webhook para usar customer ID em vez de email (depende de como você cria clientes no Stripe).
 - (II.a) Melhorar o painel de moderação com filtros, paginação e comentários de moderador.
 - (III.a) Fazer commits locais e instruções precisas para conectar ao GitHub e ativar as Actions (posso gerar comandos prontos).


---
Atualizações finais adicionadas em 2025-11-04T23:30:27.678554 UTC

A) Stripe (customer ID): O webhook agora tenta identificar o usuário por `stripeCustomerId` (campo no modelo User). Fluxo recomendado:
  1. Ao criar um cliente no Stripe (na tela de checkout ou via API), salve o `customer.id` no usuário em `stripeCustomerId`.
  2. Configure `STRIPE_SECRET` e `STRIPE_WEBHOOK_SECRET` no .env no backend (use chaves de teste do Dashboard do Stripe para testes).
  3. O webhook `/api/webhooks/stripe-webhook` usa `obj.customer` ou `customer_email` para localizar o usuário e atualiza `isSubscriber` e `subscriptionUntil` conforme os metadados recebido do Stripe.

B) Admin role & segurança:
  - Usuários agora têm campo `role` (user|admin). Para conceder privilégios admin, defina `role:'admin'` no documento do usuário no banco (MongoDB).
  - Rota de moderação administrativa (`/api/moderation_admin/*`) exige token e role === 'admin'.

C) Painel de moderação melhorado:
  - Frontend com busca por texto e paginação: `frontend-static/admin/moderation.html`.
  - Backend filtra por `q` (título/conteúdo) e fornece paginação `page`/`limit`.

D) Docker Production + MongoDB Atlas:
  - `docker-compose.prod.yml` criado para rodar apenas backend com variáveis apontando para seu MongoDB Atlas.
  - Para criar cluster Atlas:
    1. Crie conta em https://www.mongodb.com/cloud/atlas e crie um cluster gratuito.
    2. Em "Database Access", crie um usuário e senha; em "Network Access", permita seu IP ou 0.0.0.0/0 (temporário para testes).
    3. Copie a string de conexão e substitua no `MONGO_URI` do Render / .env: `mongodb+srv://<user>:<password>@cluster0.xxxxx.mongodb.net/entrelinhas?retryWrites=true&w=majority`

E) Deploy Render & Vercel (resumo):
  - Vincule seu repositório Git (GitHub) ao Render para o backend; configure variáveis de ambiente no painel do serviço (MONGO_URI, JWT_SECRET, STRIPE_SECRET, SMTP_*).
  - No Vercel, conecte o mesmo repositório e defina a pasta `frontend-static` como publicação estática (ou use `vercel.json` presente no projeto).
  - Lembre-se de configurar `API_URL` no frontend (localStorage or env at build time) apontando para seu backend em produção.

F) Segurança (importante):
  - **Nunca** cole chaves secretas em chats públicos. Use variáveis de ambiente no backend.
  - Use HTTPS em produção e valide webhooks Stripe com `STRIPE_WEBHOOK_SECRET`.
  - Configure CORS adequadamente para permitir apenas seu domínio frontend.

Se quiser, eu posso agora:
  1) Gerar um script com comandos exatos para você rodar `scripts/create_repo.sh` e conectar ao GitHub, e ativar os workflows GH Actions (III.a).
  2) Melhorar o painel de moderação com comentários e logs (II.a).
  3) Ajustar webhook para usar metadata de customer ID/metadata mais complexa (I.a).

Diz quais dessas (1,2,3) deseja que eu faça agora — ou diga 'faça tudo' para eu aplicar todas as opções.


---
AÇÕES AUTOMÁTICAS EXECUTADAS AGORA (2025-11-04T23:33:38.143252 UTC):
- Gerados scripts de deploy automático `scripts/deploy_all.sh` que usam Vercel CLI e Render API. Configure VERCEL_TOKEN and RENDER_API_KEY/RENDER_SERVICE_ID antes de rodar.
- Criado `scripts/webhook_test.sh` para simulação local de webhook Stripe.
- Adicionado `routes/webhook_advanced.js` com tratamento avançado e logs de webhook.
- Melhorias de moderação: `routes/moderation_logs.js`, model `ModerationLog.js` e frontend de moderação aperfeiçoado (`frontend-static/admin/moderation.html`) com comentários e logging.
- Criado infraestrutura como código de exemplo (Terraform para DigitalOcean) em `infrastructure/terraform_digitalocean/` — *exemplo* apenas.
- Atualizado instruções para deploy em Vercel, Render e DigitalOcean; lembre-se de usar variáveis de ambiente e manter chaves secretas seguras.

IMPORTANTE — LEIA COM ATENÇÃO:
- Eu não posso, por conta própria, provisionar recursos em sua conta cloud (Vercel, Render, DigitalOcean) sem acesso/autenticação. Todos os scripts gerados **executam localmente** ou via CLI usando os tokens que você prover no seu ambiente.
- Se quiser que eu faça deploy real, você precisa me fornecer acesso explícito (por exemplo, adicionar um repositório ou convidar um colaborador) — caso em que eu posso gerar os commits e instruções automáticas. Sem isso, eu forneço todos os artefatos e scripts para você executar com segurança.
- Nunca cole chaves secretas em chats públicos ou em repositórios sem proteção. Use secrets no GitHub Actions / Vercel / Render dashboards.

Se deseja que eu agora:
  A) Gere os commits prontos (git commit tree) como patch para aplicação local (eu gero um arquivo patch) para que você aplique nos seus arquivos locais;
  B) Criar um arquivo README_DEPLOY_QUICKSTART.md com passo a passo exato (com comandos copiados/prontos) para executar tudo;
  C) Eu mesmo conectar a um repositório e fazer deploy (preciso de permissão explícita e URL do repositório).

Responda com 'A', 'B', 'C' ou 'faça tudo' e eu prossigo conforme você escolher.
