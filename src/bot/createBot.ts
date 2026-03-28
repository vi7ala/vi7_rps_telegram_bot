import { Bot } from "grammy";

import { registerHelpCommand } from "../commands/help.js";
import { registerRpsCommand } from "../commands/rps.js";
import { registerStartCommand } from "../commands/start.js";
import { SessionStore } from "../game/sessionStore.js";

export function createBot(token: string) {
  const bot = new Bot(token);
  const store = new SessionStore();

  registerStartCommand(bot);
  registerHelpCommand(bot);
  registerRpsCommand(bot, store);

  bot.catch((error) => {
    console.error("Bot error", error.error);
  });

  return bot;
}
