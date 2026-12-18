const { Events, EmbedBuilder } = require("discord.js");

module.exports = {
  name: Events.GuildBanAdd,
  async execute(ban, client) {
    const channel = await ban.guild.channels.fetch(client.config.channels.banLogs).catch(() => null);
    if (!channel?.isTextBased()) return;

    const embed = new EmbedBuilder()
      .setColor(client.config.colors.danger)
      .setTitle("🚫 User Banned")
      .setDescription(`${ban.user} has been banned from **${ban.guild.name}**.`)
      .setThumbnail(ban.user.displayAvatarURL({ extension: "png", size: 256 }))
      .setTimestamp();

    await channel.send({ embeds: [embed] }).catch((error) => {
      require("../utils/logger").error("Could not send ban log:", error);
    });
  }
};
