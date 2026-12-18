require("dotenv").config();

const { REST, Routes } = require("discord.js");
const fs = require("node:fs");
const path = require("node:path");

const token = process.env.BOT_TOKEN || process.env.Zeraya_Bot;
const clientId = process.env.CLIENT_ID;
const guildId = process.env.GUILD_ID;

if (!token || !clientId) {
  console.error("Set BOT_TOKEN and CLIENT_ID in your .env file.");
  process.exit(1);
}

const commands = [];
const commandsPath = path.join(__dirname, "commands");

for (const category of fs.readdirSync(commandsPath)) {
  const categoryPath = path.join(commandsPath, category);
  if (!fs.statSync(categoryPath).isDirectory()) continue;

  for (const file of fs.readdirSync(categoryPath).filter((name) => name.endsWith(".js"))) {
    const command = require(path.join(categoryPath, file));
    commands.push(command.data.toJSON());
  }
}

const rest = new REST({ version: "10" }).setToken(token);

(async () => {
  try {
    console.log(`Registering ${commands.length} slash commands...`);
    if (guildId) {
      await rest.put(Routes.applicationGuildCommands(clientId, guildId), { body: commands });
      console.log("Guild slash commands registered.");
    } else {
      await rest.put(Routes.applicationCommands(clientId), { body: commands });
      console.log("Global slash commands registered. They may take a little while to appear.");
    }
  } catch (error) {
    console.error("Command registration failed:", error);
    process.exitCode = 1;
  }
})();
