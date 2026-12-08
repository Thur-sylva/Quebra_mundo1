# Documentação de Domínio

Como as skills de engenharia devem consumir a documentação de domínio deste repositório ao explorar a base de código.

## Antes de explorar, leia estes arquivos

- **`GLOSSARY.md`** na raiz do repositório, ou
- **`GLOSSARY-MAP.md`** na raiz caso exista (em repositórios multi-contexto, ele aponta para um `GLOSSARY.md` por contexto; leia cada um relevante ao assunto).
- **`docs/adr/`**: leia os ADRs que tocam a área em que você vai trabalhar. Em repositórios multi-contexto, verifique também `src/<context>/docs/adr/`.

Se algum desses arquivos não existir, **prossiga silenciosamente**. Não sinalize a ausência nem sugira criá-los antecipadamente. A skill `/domain-modeling` (acionada via `/grill-with-docs` e `/improve-codebase-architecture`) cria esses arquivos sob demanda conforme termos e decisões forem definidos.

## Estrutura de arquivos

Repositório single-context (layout adotado neste projeto):

```
/
├── GLOSSARY.md
├── docs/adr/
│   ├── 0001-separated-fastapi-nextjs-monorepo.md
│   └── 0002-email-reminders-via-brevo-and-vercel-cron.md
├── backend/
└── frontend/
```

## Use o vocabulário do glossário

Quando sua saída nomear um conceito de domínio (em título de issue, proposta de refatoração, hipótese ou nome de teste), use exatamente o termo definido em `GLOSSARY.md`. Não derive para sinônimos que o glossário explicitamente evita.

Se o conceito necessário ainda não estiver no glossário, isso é um sinal: ou você está inventando terminologia que o projeto não usa (reconsidere), ou existe uma lacuna real de domínio (registre via `/domain-modeling`).

## Sinalize conflitos com ADRs

Se uma proposta contradisser um ADR existente, destaque isso explicitamente em vez de sobrescrever silenciosamente:

> _Contradiz ADR-0001 (monorepo FastAPI + Next.js), mas vale reabrir porque…_
