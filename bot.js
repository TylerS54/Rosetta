require('dotenv').config();
const { Client, GatewayIntentBits, Partials } = require('discord.js');
const config = require('./config');
const RateLimiter = require('./rateLimit');
const Translator = require('./translator');

const client = new Client({
  intents: [
    GatewayIntentBits.Guilds,
    GatewayIntentBits.GuildMessages,
    GatewayIntentBits.GuildMessageReactions,
    GatewayIntentBits.MessageContent,
    GatewayIntentBits.DirectMessages
  ],
  partials: [
    Partials.Message,
    Partials.Channel,
    Partials.Reaction
  ]
});

const rateLimiter = new RateLimiter();
const translator = new Translator();

client.once('ready', () => {
  console.log(`✅ Bot is online as ${client.user.tag}`);
  console.log(`📊 Serving ${client.guilds.cache.size} servers`);
  
  // Cleanup rate limiter every 5 minutes
  setInterval(() => rateLimiter.cleanup(), 5 * 60 * 1000);
});

client.on('messageReactionAdd', async (reaction, user) => {
  // Ignore bot reactions
  if (user.bot) return;

  try {
    // Fetch partial data if needed
    if (reaction.partial) {
      await reaction.fetch();
    }
    if (reaction.message.partial) {
      await reaction.message.fetch();
    }

    const emoji = reaction.emoji.name;
    const targetLanguage = config.flagToLanguage[emoji];

    // Check if the emoji is a supported flag
    if (!targetLanguage) {
      return; // Not a flag we support
    }

    // Check rate limiting
    if (rateLimiter.isRateLimited(user.id)) {
      const remainingTime = rateLimiter.getRemainingTime(user.id);
      try {
        await user.send(
          `⏱️ You're sending translation requests too quickly! Please wait ${remainingTime} seconds before trying again.`
        );
      } catch (error) {
        console.log(`Could not DM user ${user.tag}: ${error.message}`);
      }
      return;
    }

    const messageContent = reaction.message.content;

    // Check if message has content to translate
    if (!messageContent || messageContent.trim().length === 0) {
      try {
        await user.send('❌ Cannot translate an empty message or media-only content.');
      } catch (error) {
        console.log(`Could not DM user ${user.tag}: ${error.message}`);
      }
      return;
    }

    // Translate the message
    console.log(`Translating for ${user.tag}: "${messageContent}" to ${targetLanguage}`);
    
    const translatedText = await translator.translate(messageContent, targetLanguage);

    // Send DM with translation
    const dmMessage = `🌐 **Translation** (${emoji}):\n\n**Original:**\n${messageContent}\n\n**Translated:**\n${translatedText}`;
    
    try {
      await user.send(dmMessage);
      console.log(`✅ Sent translation to ${user.tag}`);
    } catch (error) {
      console.error(`❌ Could not DM user ${user.tag}:`, error.message);
      // Try to notify in the channel if DMs are disabled
      if (reaction.message.channel.isTextBased()) {
        await reaction.message.channel.send(
          `${user}, I couldn't send you a DM. Please enable DMs from server members!`
        );
      }
    }

  } catch (error) {
    console.error('Error handling reaction:', error);
    try {
      await user.send('❌ An error occurred while translating. Please try again later.');
    } catch (dmError) {
      console.log(`Could not send error message to ${user.tag}`);
    }
  }
});

// Error handling
client.on('error', error => {
  console.error('Discord client error:', error);
});

process.on('unhandledRejection', error => {
  console.error('Unhandled promise rejection:', error);
});

// Login
client.login(config.token);
