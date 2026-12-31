require("dotenv").config();
const express = require("express");
const { Telegraf, Markup } = require("telegraf");
const path = require("path");

const token = process.env.BOT_TOKEN;
const webappUrl = process.env.WEBAPP_URL;
const port = process.env.PORT || 3000;

if (!token || !webappUrl) {
  console.error("Missing BOT_TOKEN or WEBAPP_URL. Copy .env.example to .env and fill both values.");
  process.exit(1);
}
if (!webappUrl.startsWith("https://")) {
  console.error("WEBAPP_URL must use HTTPS for Telegram Mini Apps.");
  process.exit(1);
}

const app = express();
app.use(express.static(path.join(__dirname, "public")));
app.get("/health", (_req, res) => res.json({ ok: true, app: "PARA" }));

const bot = new Telegraf(token);
const launchKeyboard = Markup.keyboard([
  [Markup.button.webApp("📖 Start Reading with PARA", webappUrl)]
]).resize();

bot.start(async (ctx) => {
  await ctx.reply(
    "Welcome to PARA — Phase Academy Reading Assistant!\\n\\nRead original moral stories, learn vocabulary, listen to passages and test your understanding.\\n\\nTap the button below to begin.",
    launchKeyboard
  );
});
bot.help((ctx) => ctx.reply("Tap “📖 Start Reading with PARA” to open the reading app.", launchKeyboard));

app.listen(port, () => console.log(`PARA web server listening on ${port}`));
bot.launch().then(() => console.log("PARA Telegram bot is running."));

process.once("SIGINT", () => bot.stop("SIGINT"));
process.once("SIGTERM", () => bot.stop("SIGTERM"));