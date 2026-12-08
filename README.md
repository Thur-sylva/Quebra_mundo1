# Coletivo Quebra Mundo

Plataforma institucional e de divulgação do **Coletivo Quebra Mundo**, cobrindo seu repertório de **Espetáculos**, agenda de **Sessões** em cartaz, **Integrantes**, **Projetos Culturais** e **Lembretes** para o **Público**.

## Arquitetura

Este repositório organiza dois projetos independentes com deploys separados na Vercel, conforme a [ADR-0001](docs/adr/0001-separated-fastapi-nextjs-monorepo.md):

- `backend/` — API REST em Python (**FastAPI**, SQLAlchemy 2.x, Alembic e PostgreSQL).
- `frontend/` — Interface web em **Next.js** (App Router, TypeScript strict e Tailwind CSS).
- `docs/adr/` — Decisões arquiteturais ([ADR-0001](docs/adr/0001-separated-fastapi-nextjs-monorepo.md), [ADR-0002](docs/adr/0002-email-reminders-via-brevo-and-vercel-cron.md)).
- `GLOSSARY.md` — Vocabulário ubíquo do domínio do Coletivo.

## Como executar localmente (Docker Compose)

Com um único comando, o ambiente sobe `postgres`, `mailpit` (captura local de e-mails), `backend` e `frontend` sem depender de credenciais externas:

```bash
docker compose up --build
```

Serviços disponíveis:

| Serviço | Endereço | Descrição |
| :--- | :--- | :--- |
| Frontend (Next.js) | http://localhost:3000 | Site do Coletivo Quebra Mundo |
| Backend (FastAPI) | http://localhost:8000/api/v1/health | Verificação de saúde da API e do PostgreSQL |
| Documentação OpenAPI | http://localhost:8000/docs | Swagger UI do backend |
| Mailpit (UI) | http://localhost:8025 | Caixa de entrada local para testes de **Lembretes** |

Para encerrar os containers:

```bash
docker compose down
```

## Migrações e Testes

### Backend (`backend/`)

Com ambiente virtual local (`backend/.venv`):

```bash
cd backend
python -m venv .venv
# Windows (PowerShell): .\.venv\Scripts\Activate.ps1
# Linux/macOS: source .venv/bin/activate
pip install -r requirements-dev.txt
pytest
```

Migrações Alembic (com PostgreSQL em execução):

```bash
docker compose exec backend alembic upgrade head
```

### Frontend (`frontend/`)

```bash
cd frontend
npm install
npm run lint
npm run typecheck
npm run build
```

## Deploy na Vercel

Configure dois projetos independentes na Vercel apontando para este repositório:

1. **Projeto Backend:** Root Directory = `backend` (usa `backend/vercel.json` + `backend/api/index.py` e variáveis do Neon/Cloudinary/Brevo).
2. **Projeto Frontend:** Root Directory = `frontend` (usa `BACKEND_API_URL` apontando para a URL de produção do backend).
