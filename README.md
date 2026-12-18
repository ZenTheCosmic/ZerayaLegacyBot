# Zeraya v2

A modular Discord bot using discord.js v14 with both prefix and slash commands.

## Requirements
- Node.js 18.17.0 or newer (Node.js 20 LTS recommended)
- A Discord application and bot
- The bot invited with the required permissions

## Setup
1. Extract the project.
2. Run `npm install`.
3. Copy `.env.example` to `.env`.
4. Set `BOT_TOKEN` and `CLIENT_ID`. Optionally set `GUILD_ID` for a test server.
5. In the Discord Developer Portal, enable **Server Members Intent** and **Message Content Intent** under Bot > Privileged Gateway Intents.
6. Invite the bot with `bot` and `applications.commands` scopes. Grant View Channels, Send Messages, Embed Links, Read Message History, Ban Members, and Manage Messages as appropriate.
7. Run `npm run deploy` to register slash commands.
8. Run `npm start` to start Zeraya.

## Commands

| Prefix | Slash | Purpose |
|---|---|---|
| `!ping` | `/ping` | Check latency |
| `!serverinfo` | `/serverinfo` | Show server information |
| `!embed #480FB4 \| Title \| Description` | `/embed` | Create an embed |
| `!ban @member reason` | `/ban` | Ban a member |

The embed command requires **Manage Messages**. Ban requires **Ban Members**. The bot also needs the matching permissions and a role higher than the member it is moderating.

## Legacy token variable
The bot accepts `BOT_TOKEN`. For compatibility with your old setup, it also checks `Zeraya_Bot`, but `BOT_TOKEN` is recommended.

## Notes
- Keep `.env` private. Never share your bot token or upload it to GitHub.
- The configured welcome, leave, and ban-log channel IDs are carried over from your original code.
- The bot needs the Server Members and Message Content privileged intents enabled in the Developer Portal.
- `GuildModeration` is included for ban event delivery.
