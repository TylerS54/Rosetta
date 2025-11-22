module.exports = {
  token: process.env.DISCORD_BOT_TOKEN,
  
  // Rate limiting: max 5 translations per user per minute
  rateLimit: {
    maxRequests: 5,
    windowMs: 60000 // 1 minute
  },
  
  // Map flag emojis to language codes
  flagToLanguage: {
    '🇺🇸': 'en', '🇬🇧': 'en',
    '🇪🇸': 'es', '🇲🇽': 'es',
    '🇫🇷': 'fr',
    '🇩🇪': 'de',
    '🇮🇹': 'it',
    '🇵🇹': 'pt', '🇧🇷': 'pt',
    '🇷🇺': 'ru',
    '🇯🇵': 'ja',
    '🇰🇷': 'ko',
    '🇨🇳': 'zh',
    '🇸🇦': 'ar',
    '🇮🇳': 'hi',
    '🇳🇱': 'nl',
    '🇵🇱': 'pl',
    '🇹🇷': 'tr',
    '🇻🇳': 'vi',
    '🇹🇭': 'th',
    '🇸🇪': 'sv',
    '🇳🇴': 'no',
    '🇩🇰': 'da',
    '🇫🇮': 'fi',
    '🇬🇷': 'el',
    '🇨🇿': 'cs',
    '🇷🇴': 'ro',
    '🇭🇺': 'hu',
    '🇮🇩': 'id',
    '🇵🇭': 'tl'
  }
};
