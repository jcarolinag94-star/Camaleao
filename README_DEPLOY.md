# Deploy - Camaleão v1.0 (rebuild/production-ready)

Autor: Jéssica Carolina Gomes Pires
Signature ID: CML-AUTH-SIGN-PRIME
Signature Hash: AUTH::JESSICA-CAROLINA-GOMES-PIRES::CAMALEAO_CORE_1.0

Modo de deploy: Railway (UI recommended) — modo: autonomia_assistida
Branch sugerida: rebuild/production-ready

Variáveis de ambiente obrigatórias (exemplo em .env.production.example):
- NODE_ENV=production
- MONGO_URI=mongodb://localhost:27017/entrelinhas
- STRIPE_SECRET=mock_stripe_key
- JWT_SECRET=mock_jwt_secret
- USE_MOCKS=true

Observações sobre USE_MOCKS=true:
- O projeto foi configurado para operar em modo mock. Com USE_MOCKS=true, as rotas principais responderão com dados simulados e o serviço não depende de um MongoDB acessível.
- Ao usar Railway, não aponte MONGO_URI para localhost se desejar persistência; use o plugin MongoDB do Railway ou um cluster Atlas.

Passos rápidos (UI Railway):
1. Faça login em https://railway.app/ e crie um novo projeto.
2. Selecione "Deploy from GitHub" e conecte o repositório que contém este código (branch: rebuild/production-ready).
3. Em Settings -> Variables, adicione as variáveis listadas acima. Para deploy rápido mantenha USE_MOCKS=true.
4. Clique em Deploy. O Railway executará `npm install` e `npm start` no diretório backend-node (Procfile define o comando alternativo).
5. Após deploy, verifique a URL pública e execute os smoke tests definidos no README ou com os comandos curl.

Logs e relatórios gerados durante o rebuild estão incluídos no pacote (REBUILD_LOG.txt, TEST_SMOKE_REPORT.json, AUTOFIX_APPLIED.log, RAILWAY_DEPLOY_FINAL_LOG.txt).

Assinatura e integridade:
- Este pacote contém assinatura autoral protegida e hash de integridade embutidos nos arquivos principais (server.js header e README_DEPLOY.md).