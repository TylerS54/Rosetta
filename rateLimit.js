const config = require('./config');

class RateLimiter {
  constructor() {
    // Store user request timestamps: userId -> [timestamps]
    this.userRequests = new Map();
  }

  isRateLimited(userId) {
    const now = Date.now();
    const userTimestamps = this.userRequests.get(userId) || [];
    
    // Remove timestamps outside the time window
    const validTimestamps = userTimestamps.filter(
      timestamp => now - timestamp < config.rateLimit.windowMs
    );
    
    // Check if user exceeded rate limit
    if (validTimestamps.length >= config.rateLimit.maxRequests) {
      return true;
    }
    
    // Add current timestamp and update
    validTimestamps.push(now);
    this.userRequests.set(userId, validTimestamps);
    
    return false;
  }

  getRemainingTime(userId) {
    const userTimestamps = this.userRequests.get(userId) || [];
    if (userTimestamps.length === 0) return 0;
    
    const oldestTimestamp = userTimestamps[0];
    const timeElapsed = Date.now() - oldestTimestamp;
    const remainingTime = config.rateLimit.windowMs - timeElapsed;
    
    return Math.ceil(remainingTime / 1000); // Return seconds
  }

  cleanup() {
    // Periodically clean up old entries
    const now = Date.now();
    for (const [userId, timestamps] of this.userRequests.entries()) {
      const validTimestamps = timestamps.filter(
        timestamp => now - timestamp < config.rateLimit.windowMs
      );
      
      if (validTimestamps.length === 0) {
        this.userRequests.delete(userId);
      } else {
        this.userRequests.set(userId, validTimestamps);
      }
    }
  }
}

module.exports = RateLimiter;
