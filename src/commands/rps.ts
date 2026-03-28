import { Bot, InlineKeyboard } from "grammy";

import { getMoveLabel, getRoundResult } from "../game/rps.js";
import { SessionStore } from "../game/sessionStore.js";
import type { Move } from "../game/types.js";

const MOVES: Move[] = ["rock", "paper", "scissors"];

function createKeyboard() {
  return new InlineKeyboard()
    .text("Камень", "rps:rock")
    .text("Ножницы", "rps:scissors")
    .text("Бумага", "rps:paper");
}

function getDisplayName(username: string | undefined, firstName: string | undefined, userId: number) {
  if (username) {
    return `@${username}`;
  }

  if (firstName) {
    return firstName;
  }

  return `user:${userId}`;
}

function buildRoundText(playersCount: number) {
  return [
    "Раунд начат.",
    "Нажмите на кнопку ниже, чтобы выбрать ход.",
    `Сейчас выбрали: ${playersCount}`,
  ].join("\n");
}

export function registerRpsCommand(bot: Bot, store: SessionStore) {
  bot.command("rps", async (ctx) => {
    if (ctx.chat.type === "private") {
      await ctx.reply("Команду /rps лучше запускать в группе.");
      return;
    }

    const message = await ctx.reply(buildRoundText(0), {
      reply_markup: createKeyboard(),
    });

    store.create(ctx.chat.id, message.message_id);
  });

  bot.callbackQuery(/^rps:(rock|paper|scissors)$/, async (ctx) => {
    const move = ctx.match[1] as Move;
    const chat = ctx.chat;
    const from = ctx.from;

    if (!chat) {
      await ctx.answerCallbackQuery({
        text: "Не удалось определить чат.",
        show_alert: true,
      });
      return;
    }

    const session = store.saveChoice(chat.id, from.id, from.username, move);

    if (!session) {
      await ctx.answerCallbackQuery({
        text: "Раунд уже завершен или не найден. Запусти /rps еще раз.",
        show_alert: true,
      });
      return;
    }

    await ctx.answerCallbackQuery({
      text: `Ход принят: ${getMoveLabel(move)}`,
    });

    await ctx.editMessageText(buildRoundText(session.choices.size), {
      reply_markup: createKeyboard(),
    });

    if (session.choices.size < 2) {
      return;
    }

    const [first, second] = Array.from(session.choices.values());
    const result = getRoundResult(first.move, second.move);
    const firstName = getDisplayName(first.username, undefined, first.userId);
    const secondName = getDisplayName(second.username, undefined, second.userId);

    let summary = "";

    if (result === "draw") {
      summary = "Ничья.";
    } else if (result === "first") {
      summary = `${firstName} победил.`;
    } else {
      summary = `${secondName} победил.`;
    }

    store.clear(chat.id);

    await ctx.reply(
      [
        "Раунд завершен.",
        `${firstName}: ${getMoveLabel(first.move)}`,
        `${secondName}: ${getMoveLabel(second.move)}`,
        summary,
      ].join("\n"),
    );
  });

  bot.on("message:text", async (ctx, next) => {
    const text = ctx.message.text.trim();

    if (text.startsWith("/")) {
      await next();
      return;
    }

    await next();
  });
}
