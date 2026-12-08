# Monorepo com FastAPI e Next.js em Deploys Separados

Migramos o protótipo monolítico em Python/Bottle para um monorepo com dois projetos e deploys independentes na Vercel (`backend/` em FastAPI + PostgreSQL no Neon + Cloudinary para imagens; `frontend/` em Next.js + TypeScript + Tailwind), com autenticação de Administrador mediada pelo Next.js em cookies `HttpOnly`/`Secure`. Essa separação organiza responsabilidades entre API e interface, mantém Python no backend e garante SEO, previews Open Graph e baixo tempo de resposta sem hibernação no plano gratuito.

## Opções Consideradas

- **Evoluir Python/Bottle ou FastAPI + Jinja2/HTMX (deploy único):** menor número de peças, mas o coletivo preferiu separar API e frontend pela organização, e planos gratuitos tradicionais de container (como Render Free) sofrem hibernação de 30–50s.
- **Full-stack apenas em Next.js:** reduziria a um único runtime, mas abriria mão de manter a API em Python/FastAPI.

## Consequências

- Exige manter dois projetos de deploy apontando para `backend/` e `frontend/` e contratos de API versionados/tipados entre ambos.
- Cookies de sessão de Administrador passam pelo BFF/proxy do Next.js para evitar bloqueios cross-domain em navegadores móveis (especialmente Safari/iOS).
- Banco de dados (Neon) e mídia (Cloudinary) são externos e obrigatórios em produção, já que o runtime serverless não possui disco persistente.
- Para desenvolvimento e testes locais com um único comando (`docker compose up`), o monorepo inclui `docker-compose.yml` subindo `backend`, `frontend`, PostgreSQL local e captura local de e-mails (ex.: Mailpit) sem depender de credenciais externas.
