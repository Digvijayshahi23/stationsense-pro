import Redis from 'ioredis';

// Create a robust Redis client that won't crash the app if Redis is unavailable
class CacheManager {
  private redis: Redis | null = null;
  private fallbackCache: Map<string, { value: string; expiry: number }> = new Map();

  constructor() {
    try {
      // Connect to local redis by default. In production, use process.env.REDIS_URL
      this.redis = new Redis(process.env.REDIS_URL || 'redis://localhost:6379', {
        maxRetriesPerRequest: 1,
        retryStrategy(times) {
          if (times > 2) {
            return null; // Stop retrying, use memory fallback
          }
          return Math.min(times * 50, 2000);
        },
      });

      this.redis.on('error', (err) => {
        // Silently handle connection errors so we can fallback to memory cache
        console.warn('Redis connection failed, falling back to in-memory cache.');
      });
    } catch (error) {
      console.warn('Failed to initialize Redis, using memory cache.');
    }
  }

  async get(key: string): Promise<string | null> {
    if (this.redis && this.redis.status === 'ready') {
      try {
        return await this.redis.get(key);
      } catch (e) {
        return this.getFromMemory(key);
      }
    }
    return this.getFromMemory(key);
  }

  async set(key: string, value: string, ttlSeconds: number = 300): Promise<void> {
    if (this.redis && this.redis.status === 'ready') {
      try {
        await this.redis.set(key, value, 'EX', ttlSeconds);
        return;
      } catch (e) {
        this.setToMemory(key, value, ttlSeconds);
      }
    } else {
      this.setToMemory(key, value, ttlSeconds);
    }
  }

  private getFromMemory(key: string): string | null {
    const item = this.fallbackCache.get(key);
    if (!item) return null;
    if (Date.now() > item.expiry) {
      this.fallbackCache.delete(key);
      return null;
    }
    return item.value;
  }

  private setToMemory(key: string, value: string, ttlSeconds: number): void {
    this.fallbackCache.set(key, {
      value,
      expiry: Date.now() + ttlSeconds * 1000,
    });
  }
}

export const cache = new CacheManager();
