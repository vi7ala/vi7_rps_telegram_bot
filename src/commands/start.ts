import type { Bot } from "grammy";

export function registerStartCommand(bot: Bot) {
  bot.command("start", async (ctx) => {
    await ctx.reply(
      [
        "Привет! Я бот для игры в камень, ножницы, бумагу.",
        "Добавь меня в группу и запусти /rps, чтобы начать раунд.",
      ].join("\n"),
    );
  });
}
