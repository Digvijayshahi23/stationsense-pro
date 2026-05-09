import Redis from 'ioredis';

class CacheManager {
  private redis: Redis | null = null;
  private fallbackCache: Map<string, { value: string; expiry: number }> = new Map();

  constructor() {
    try {
      this.redis = new Redis(process.env.REDIS_URL || 'redis://localhost:6379', {
        maxRetriesPerRequest: 1,
        retryStrategy(times) {
          if (times > 2) return null;
          return Math.min(times * 50, 2000);
        },
      });
      this.redis.on('error', () => {});
    } catch (error) {
      console.warn('Failed to initialize Redis, using memory cache.');
    }
  }

  async get<T>(key: string): Promise<T | null> {
    let data: string | null = null;
    if (this.redis && this.redis.status === 'ready') {
      try {
        data = await this.redis.get(key);
      } catch (e) {
        data = this.getFromMemory(key);
      }
    } else {
      data = this.getFromMemory(key);
    }
    return data ? JSON.parse(data) : null;
  }

  async set<T>(key: string, value: T, ttlSeconds: number = 300): Promise<void> {
    const stringValue = JSON.stringify(value);
    if (this.redis && this.redis.status === 'ready') {
      try {
        await this.redis.set(key, stringValue, 'EX', ttlSeconds);
        return;
      } catch (e) {
        this.setToMemory(key, stringValue, ttlSeconds);
      }
    } else {
      this.setToMemory(key, stringValue, ttlSeconds);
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
export const cacheHelpers = cache; // For backwards compatibility
