const { Events } = require("discord.js");
const logger = require("../utils/logger");

module.exports = {
  name: Events.MessageCreate,
  async execute(message, client) {
    if (!message.guild || message.author.bot) return;

    const prefix = client.config.prefix;
    if (!message.content.startsWith(prefix)) return;

    const body = message.content.slice(prefix.length).trim();
    if (!body) return;

    const [name, ...args] = body.split(/\s+/);
    const command = [...client.commands.values()].find(
      (item) => item.prefixName === name.toLowerCase()
    );

    if (!command?.executePrefix) return;

    try {
      await command.executePrefix(message, args, client);
    } catch (error) {
      logger.error(`Prefix command ${name} failed:`, error);
      await message.reply("Something went wrong while running that command.").catch(() => {});
    }
  }
};
