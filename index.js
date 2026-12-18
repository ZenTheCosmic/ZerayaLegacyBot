require("dotenv").config();

const { Client, GatewayIntentBits, Partials } = require("discord.js");
const config = require("./config/config");
const loadEvents = require("./handlers/eventHandler");
const loadCommands = require("./handlers/commandHandler");
const logger = require("./utils/logger");

const token = process.env.BOT_TOKEN || process.env.Zeraya_Bot;

if (!token) {
  logger.error("Missing bot token. Add BOT_TOKEN to your .env file.");
  process.exit(1);
}

const client = new Client({
  intents: [
    GatewayIntentBits.Guilds,
    GatewayIntentBits.GuildMembers,
    GatewayIntentBits.GuildMessages,
    GatewayIntentBits.MessageContent,
    GatewayIntentBits.GuildModeration
  ],
  partials: [Partials.User, Partials.GuildMember]
});

client.config = config;
client.commands = new Map();

loadCommands(client);
loadEvents(client);

process.on("unhandledRejection", (error) => {
  logger.error("Unhandled promise rejection:", error);
});

process.on("uncaughtException", (error) => {
  logger.error("Uncaught exception:", error);
  process.exit(1);
});

client.login(token).catch((error) => {
  logger.error("Discord login failed:", error);
  process.exit(1);
});
