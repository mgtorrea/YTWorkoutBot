import { Bot } from "gramio"
import { config } from "./config.ts"
import { processMessage } from "./MessageProcessor/index.ts";

export const bot = new Bot(config.BOT_TOKEN)
    .command("start", (ctx) => ctx.send("Hello! 👋"))
    .command("help", (ctx) => ctx.send("Here's what I can do..."))
    .onStart(({ info }) => console.log(`Running as @${info.username}`))
    .on("message", (context) => {
        if (context.from.username !== config.TELEGRAM_ALLOWED_USER_NAME) {
            console.log(`Invalid user: ${context.from.username}`);
            return;
        }
        if (context.text) processMessage(context.text);
        console.log(`Stored new entry: ${context.text}`)
    });