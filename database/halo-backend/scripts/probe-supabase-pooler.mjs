import dotenv from 'dotenv';
import pg from 'pg';

dotenv.config();

const { Client } = pg;

const raw = process.env.DATABASE_URL;
if (!raw) {
  console.error('Missing DATABASE_URL');
  process.exit(2);
}

// Parse a postgres connection string safely
const url = new URL(raw);
const baseUser = decodeURIComponent(url.username);
const database = url.pathname?.replace(/^\//, '') || 'postgres';

const candidateRegions = [
  'us-east-1',
  'us-west-1',
  'us-west-2',
  'ca-central-1',
  'eu-west-1',
  'eu-west-2',
  'eu-west-3',
  'eu-central-1',
  'ap-south-1',
  'ap-southeast-1',
  'ap-southeast-2',
  'ap-northeast-1',
  'ap-northeast-2',
  'sa-east-1',
];

const ports = [6543, 5432];

function buildCandidate(region, port) {
  const u = new URL(raw);
  // Avoid pg-connection-string enforcing stricter sslmode semantics.
  u.searchParams.delete('sslmode');
  u.searchParams.delete('uselibpqcompat');
  u.hostname = `aws-0-${region}.pooler.supabase.com`;
  u.port = String(port);

  return {
    region,
    port,
    host: u.hostname,
    user: decodeURIComponent(u.username),
    database: u.pathname?.replace(/^\//, '') || database,
    connectionString: u.toString(),
  };
}

async function tryConnect({ region, port, connectionString }) {
  const client = new Client({
    connectionString,
    ssl: { rejectUnauthorized: false },
    connectionTimeoutMillis: 4000,
  });

  try {
    await client.connect();
    const res = await client.query('select 1 as ok');
    await client.end();
    return { ok: true, region, port, result: res.rows?.[0]?.ok };
  } catch (err) {
    try { await client.end(); } catch {}
    return { ok: false, region, port, error: err?.message || String(err) };
  }
}

console.log('Probing Supabase pooler endpoints...');
console.log(`- current user: ${baseUser}`);
console.log(`- current database: ${database}`);

let found = null;
for (const port of ports) {
  for (const region of candidateRegions) {
    const cand = buildCandidate(region, port);
    const r = await tryConnect(cand);

    if (r.ok) {
      console.log(`✅ SUCCESS region=${region} port=${port}`);
      found = { region, port };
      break;
    }

    const msg = (r.error || '').split('\n')[0];
    console.log(`❌ region=${region} port=${port} -> ${msg}`);
  }
  if (found) break;
}

if (!found) {
  console.log('\nNo pooler endpoint succeeded. Likely causes:');
  console.log('- outbound port blocked (5432/6543) by network/firewall');
  console.log('- wrong DB password');
  console.log('- project paused');
  process.exit(1);
}

console.log(`\nSuggested DATABASE_URL host: aws-0-${found.region}.pooler.supabase.com:${found.port}`);
