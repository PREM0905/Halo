const { createClient } = require('@supabase/supabase-js');
const dotenv = require('dotenv');
// Load from .env.local manually since we are running via node
const fs = require('fs');
const path = require('path');

const envConfig = dotenv.parse(fs.readFileSync('.env.local'));
for (const k in envConfig) {
    process.env[k] = envConfig[k];
}

const supabase = createClient(process.env.NEXT_PUBLIC_SUPABASE_URL, process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY);

async function testConnection() {
    console.log("Testing Supabase Connection...");
    console.log("URL:", process.env.NEXT_PUBLIC_SUPABASE_URL);

    // 1. Try to fetch 1 user
    const { data: users, error: userError } = await supabase.from('users').select('*').limit(1);
    if (userError) {
        console.error("❌ User Fetch Error:", userError);
    } else {
        console.log("✅ Users Found:", users.length);
        if (users.length > 0) console.log("   First User:", users[0]);
    }

    // 2. Fetch specific ghost circle
    const { data: ghosts, error: ghostError } = await supabase.from('circles').select('*').ilike('name', '%All-nighter%');

    if (ghosts && ghosts.length > 0) {
        console.log("👻 FOUND GHOST DATA:", ghosts);
        // DELETE THEM
        const { error: delError } = await supabase.from('circles').delete().in('id', ghosts.map(c => c.id));
        if (!delError) console.log("✅ DELETED GHOST DATA");
        else console.error("❌ Failed to delete ghost:", delError);
    } else {
        console.log("✅ No 'All-nighter' found in Database.");
    }

    // 3. Try to fetch circles
    const { data: circles, error: circleError } = await supabase.from('circles').select('*');
    if (circleError) {
        console.error("❌ Circle Fetch Error:", circleError);
    } else {
        console.log("✅ Circles Found:", circles.length);
        circles.forEach(c => console.log(`   - ${c.name} (${c.id})`));
    }

    // 4. Try to INSERT a test circle
    console.log("Testing INSERT...");
    const { data: newCircle, error: insertError } = await supabase.from('circles').insert({
        name: "Test Circle Script",
        description: "Created by debug script",
        category: "Debug",
        user_id: users[0]?.id, // Use the user we found
        expires_at: new Date(Date.now() + 3600000).toISOString(),
        location: { type: 'Point', coordinates: [0, 0] }
    }).select().single();

    if (insertError) {
        console.error("❌ INSERT Error:", insertError);
    } else {
        console.log("✅ INSERT Success:", newCircle);
    }
}

testConnection();
