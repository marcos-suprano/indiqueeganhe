# Indique e Ganhe

Site de indicação: o usuário clica em "Quero indicar", preenche o próprio nome/número e o de dois amigos, e ao confirmar:

1. Os dados são salvos em um banco SQLite local (`data/app.db`).
2. Três mensagens de WhatsApp são disparadas via [Uazapi](https://docs.uazapi.com/): uma de agradecimento/desconto para quem indicou, e uma para cada amigo com o link do site para eles também indicarem e desbloquearem o presente deles.

## Como rodar

```bash
npm install
cp .env.example .env.local
npm run dev
```

Abra [http://localhost:3000](http://localhost:3000).

## Configuração da Uazapi

No `.env.local`, preencha:

- `UAZAPI_BASE_URL`: URL da sua instância (ex: `https://sua-instancia.uazapi.com`)
- `UAZAPI_TOKEN`: token da instância (enviado no header `token`)
- `NEXT_PUBLIC_SITE_URL`: URL pública do site (usada no texto enviado aos amigos)

Sem essas variáveis, o formulário continua salvando os dados normalmente, mas o envio das mensagens falha (fica registrado por indicação em `referrer_message_status`, `friend1_message_status`, `friend2_message_status`).

## Estrutura

- `app/page.tsx` — landing page com o botão "Quero indicar"
- `components/ReferralCTA.tsx` / `components/ReferralModal.tsx` — botão + modal do formulário
- `app/api/indicacoes/route.ts` — valida os dados, salva no banco e dispara as 3 mensagens
- `lib/db.ts` — schema e acesso ao SQLite (better-sqlite3)
- `lib/uazapi.ts` — cliente HTTP da Uazapi (`POST /send/text`)
- `lib/messages.ts` — textos das mensagens enviadas
- `lib/validation.ts` — validação/normalização de nome e telefone (formato BR, adiciona DDI 55 automaticamente)

## Banco de dados

SQLite local em `data/app.db` (fora do controle de versão). Para produção em ambientes serverless (ex: Vercel), o arquivo não persiste entre deploys — nesse caso, migrar para um Postgres (ex: Supabase, Neon) é recomendado.
