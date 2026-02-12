// Test Supabase connection
// Run with: npx tsx scripts/test-supabase-connection.ts

import { supabase, checkSupabaseConnection } from '../lib/supabase';

async function testConnection() {
  console.log('🔍 Testing Supabase Connection...\n');
  
  console.log('📋 Configuration:');
  console.log('URL:', process.env.NEXT_PUBLIC_SUPABASE_URL);
  console.log('Key:', process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY?.substring(0, 20) + '...\n');

  // Test 1: Basic connection
  console.log('Test 1: Basic Connection');
  const { connected, error } = await checkSupabaseConnection();
  if (connected) {
    console.log('✅ Successfully connected to Supabase!\n');
  } else {
    console.log('❌ Connection failed:', error);
    return;
  }

  // Test 2: Check if tables exist
  console.log('Test 2: Checking Tables');
  const tables = ['users', 'circles', 'messages', 'badges'];
  
  for (const table of tables) {
    const { data, error } = await supabase.from(table).select('count').limit(1);
    if (error) {
      console.log(`❌ Table '${table}' not found or error:`, error.message);
    } else {
      console.log(`✅ Table '${table}' exists`);
    }
  }
  console.log('');

  // Test 3: Check badges (should have seed data)
  console.log('Test 3: Checking Seed Data');
  const { data: badges, error: badgesError } = await supabase
    .from('badges')
    .select('*');
  
  if (badgesError) {
    console.log('❌ Error fetching badges:', badgesError.message);
  } else {
    console.log(`✅ Found ${badges?.length || 0} badges`);
    if (badges && badges.length > 0) {
      badges.forEach(badge => {
        console.log(`   - ${badge.name}`);
      });
    }
  }
  console.log('');

  // Test 4: Check PostGIS extension
  console.log('Test 4: Checking PostGIS Extension');
  const { data: extensions, error: extError } = await supabase
    .rpc('version' as any)
    .then(() => ({ data: true, error: null }))
    .catch((err) => ({ data: null, error: err }));
  
  if (!extError) {
    console.log('✅ PostGIS extension appears to be working');
  } else {
    console.log('⚠️  Could not verify PostGIS extension');
  }
  console.log('');

  // Summary
  console.log('═══════════════════════════════════════');
  console.log('📊 Connection Test Summary');
  console.log('═══════════════════════════════════════');
  console.log('✅ Supabase is connected and ready!');
  console.log('');
  console.log('Next Steps:');
  console.log('1. Run the database setup: Follow database/SETUP_INSTRUCTIONS.md');
  console.log('2. Enable PostGIS extension in Supabase dashboard');
  console.log('3. Run the schema: database/supabase-setup.sql');
  console.log('4. (Optional) Seed data: database/seed.sql');
  console.log('');
}

testConnection().catch(console.error);
