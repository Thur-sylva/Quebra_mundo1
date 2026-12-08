# Lembretes Públicos por E-mail via Brevo e Cron Diário

Os lembretes de Sessão para o Público não exigem conta nem login e são enviados por e-mail via Brevo (atrás de uma interface de provedor configurável por variáveis de ambiente), disparados por um endpoint protegido chamado via Vercel Cron diariamente às 09:00 (`America/Sao_Paulo`), complementados por confirmação imediata com link de cancelamento em 1 clique e botão de agenda (Google Calendar / `.ics`).

## Opções Consideradas

- **Resend:** excelente DX, mas sem domínio próprio verificado restringe envios apenas ao e-mail do dono da conta, impedindo o lançamento inicial em subdomínio gratuito.
- **Web Push (PWA):** não exige e-mail, mas tem entrega precária no iOS/Safari quando o visitante não instala o site na tela inicial.
- **WhatsApp (Meta Cloud API):** alta abertura, mas impõe custo por conversa, conta comercial verificada e aprovação de templates.

## Consequências

- O envio funciona imediatamente para qualquer visitante mesmo antes da compra de um domínio `.com.br`; ao adquirir domínio próprio, basta atualizar variáveis de ambiente (ou trocar o provedor por trás da interface).
- O formulário público de Lembrete exige deduplicação por `(sessão, e-mail)`, rate limit e proteção anti-bot leve para evitar abuso de cota de envio.
- Excluir diretamente uma Sessão com Lembretes ativos é bloqueado; o Administrador deve cancelá-la para acionar o aviso automático aos inscritos.
