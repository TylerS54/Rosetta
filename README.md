# Discord Translation Bot

A Discord bot that translates messages when users react with country flag emojis.

## Features

- 🌍 Translates messages to 30+ languages via flag reactions
- ⏱️ Rate limiting (5 translations per user per minute)
- 💬 Sends translations via DM
- 🔒 Free translation using deep-translator (Google Translate backend)

## Setup

### 1. Install Node.js Dependencies

```bash
npm install
```

### 2. Install Python Dependencies

Make sure you have Python installed, then run:

```bash
pip install -r requirements.txt
```

### 3. Create Discord Bot

1. Go to [Discord Developer Portal](https://discord.com/developers/applications)
2. Click "New Application" and give it a name
3. Go to "Bot" section and click "Add Bot"
4. Enable these Privileged Gateway Intents:
   - ✅ **MESSAGE CONTENT INTENT** (required)
   - ✅ **SERVER MEMBERS INTENT** (optional)
5. Copy the bot token

### 4. Configure Environment

Edit the `.env` file and add your bot token:

```
DISCORD_BOT_TOKEN=your_bot_token_here
```

### 5. Invite Bot to Server

1. Go to "OAuth2" → "URL Generator" in Discord Developer Portal
2. Select scopes: **bot**
3. Select permissions:
   - Read Messages/View Channels
   - Send Messages
   - Read Message History
   - Add Reactions
4. Copy the generated URL and open it in your browser
5. Select which server to add the bot to

Quick invite URL (replace YOUR_CLIENT_ID):
```
https://discord.com/api/oauth2/authorize?client_id=YOUR_CLIENT_ID&permissions=68608&scope=bot
```

### 6. Run the Bot

```bash
npm start
```

## Usage

1. React to any message with a country flag emoji (🇺🇸, 🇪🇸, 🇫🇷, 🇩🇪, etc.)
2. The bot will DM you with the translation
3. Rate limit: 5 translations per minute per user

## Supported Languages

🇺🇸 🇬🇧 English | 🇪🇸 🇲🇽 Spanish | 🇫🇷 French | 🇩🇪 German | 🇮🇹 Italian
🇵🇹 🇧🇷 Portuguese | 🇷🇺 Russian | 🇯🇵 Japanese | 🇰🇷 Korean | 🇨🇳 Chinese
🇸🇦 Arabic | 🇮🇳 Hindi | 🇳🇱 Dutch | 🇵🇱 Polish | 🇹🇷 Turkish
🇻🇳 Vietnamese | 🇹🇭 Thai | 🇸🇪 Swedish | 🇳🇴 Norwegian | 🇩🇰 Danish
🇫🇮 Finnish | 🇬🇷 Greek | 🇨🇿 Czech | 🇷🇴 Romanian | 🇭🇺 Hungarian
🇮🇩 Indonesian | 🇵🇭 Filipino

## Translation Service

This bot uses the `deep-translator` Python package with Google Translate backend. It's free, requires no API key, and provides high-quality translations.

## Rate Limiting

- Maximum: 5 translations per user per minute
- Automatic cleanup of old rate limit data every 5 minutes
- Users receive a notification with remaining cooldown time when rate limited

## Troubleshooting

**Bot doesn't respond to reactions:**
- Ensure MESSAGE CONTENT INTENT is enabled in Discord Developer Portal
- Check bot has permission to read messages in the channel
- Verify the bot is online (check console for "Bot is online" message)

**Can't receive DMs:**
- Users must enable "Allow direct messages from server members" in Privacy Settings
- The bot will notify in the channel if it can't send DMs

**Translation errors:**
- Make sure Python and deep-translator are installed correctly
- Check that `translate_service.py` is in the same directory as `bot.js`
- Verify Python is accessible from command line with `python --version`

**Python not found:**
- On some systems, you may need to use `python3` instead of `python`
- Edit `translator.js` and change `python` to `python3` in the command
