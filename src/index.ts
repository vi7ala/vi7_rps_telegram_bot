import { createBot } from "./bot/createBot.js";
import { env } from "./config/env.js";

async function main() {
  const bot = createBot(env.BOT_TOKEN);

  console.log("Bot is starting...");
  await bot.start();
}

main().catch((error) => {
  console.error("Failed to start bot", error);
  process.exit(1);
});
