# Telegram RPS Bot

Minimal starter for a Telegram bot on `TypeScript + grammY`.

## Scripts

- `npm install`
- `npm run dev`
- `npm run build`
- `npm run start`

## Env

Copy `.env.example` to `.env` and set:

```env
BOT_TOKEN=your_telegram_bot_token
```

## Project structure

```text
src/
  bot/
  commands/
  config/
  game/
  index.ts
```

## Current behavior

- `/start` in private chat
- `/help`
- `/rps` in a group or supergroup
- players choose with inline buttons
- bot stores the current round in memory

This is a starter scaffold, so the next step is to refine the group game flow and add persistent stats.
