import type { Bot } from "grammy";

export function registerHelpCommand(bot: Bot) {
  bot.command("help", async (ctx) => {
    await ctx.reply(
      [
        "/start - краткое описание",
        "/help - список команд",
        "/rps - начать новый раунд в группе",
      ].join("\n"),
    );
  });
}
