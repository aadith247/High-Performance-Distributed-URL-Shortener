import Redis from 'ioredis';

const redis = new Redis(process.env.REDIS_URL);
if (process.env.NODE_ENV !== 'production') global.redis = redis;

export default redis; 

