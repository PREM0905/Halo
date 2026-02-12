import dotenv from 'dotenv';
import pg from 'pg';

dotenv.config();
const { Client } = pg;

async function testConnection() {
  const client = new Client({
    connectionString: process.env.DATABASE_URL,
    ssl: { rejectUnauthorized: false }
  });

  try {
    console.log('Connecting to:', process.env.DATABASE_URL.replace(/:[^:]*@/, ':****@'));
    await client.connect();
    console.log('✅ Connection successful');
    
    const result = await client.query('SELECT 1 as test, version()');
    console.log('✅ Query successful:', result.rows[0]);
    
    await client.end();
    console.log('✅ Connection closed');
  } catch (error) {
    console.error('❌ Connection failed:', error.message);
    try { await client.end(); } catch {}
  }
}

testConnection();