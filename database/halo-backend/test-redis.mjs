import Redis from 'ioredis';

const redis = new Redis('redis://localhost:6379');

async function testRedis() {
  try {
    console.log('Testing Redis connection...');
    
    // Test ping
    const pong = await redis.ping();
    console.log('✅ Ping:', pong);
    
    // Test set/get
    await redis.set('test:key', 'Hello Redis!');
    const value = await redis.get('test:key');
    console.log('✅ Set/Get:', value);
    
    // Test keys
    const keys = await redis.keys('test:*');
    console.log('✅ Keys:', keys);
    
    // Clean up
    await redis.del('test:key');
    console.log('✅ Cleanup done');
    
    await redis.quit();
    console.log('✅ Redis connection test successful');
    
  } catch (error) {
    console.error('❌ Redis test failed:', error.message);
  }
}

testRedis();