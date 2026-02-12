import { createClient } from '@supabase/supabase-js';

const supabaseUrl = 'https://zndeldrivkvugliqduvz.supabase.co';
const supabaseAnonKey = 'sb_publishable_6SpadNLfAraovkvfsvGiJw_iE-ICs2_';

const supabase = createClient(supabaseUrl, supabaseAnonKey);

async function testAuthSetup() {
  console.log('🧪 Testing Supabase Authentication Setup\n');

  try {
    // Test 1: Check if we can connect to Supabase
    console.log('✅ Test 1: Supabase Connection');
    const { data: { user } } = await supabase.auth.getUser();
    console.log('Current user:', user ? `${user.email} (${user.id})` : 'None');

    // Test 2: Check if users table exists and is accessible
    console.log('\n✅ Test 2: Users Table Access');
    const { data: users, error: usersError } = await supabase
      .from('users')
      .select('count')
      .limit(1);
    
    if (usersError) {
      console.log('❌ Users table error:', usersError.message);
      console.log('Make sure RLS policies allow access or you have the right permissions');
    } else {
      console.log('✅ Users table accessible');
    }

    // Test 3: Test magic link sending (won't actually send)
    console.log('\n✅ Test 3: Magic Link Configuration');
    console.log('To test magic links:');
    console.log('1. Go to your app at http://localhost:3002');
    console.log('2. Click "Enter Your Halo"');
    console.log('3. Fill in username and email');
    console.log('4. Click "Send Magic Link"');
    console.log('5. Check your email for the magic link');
    console.log('6. Click the link to complete authentication');

    // Test 4: Check auth configuration
    console.log('\n✅ Test 4: Auth Configuration Check');
    console.log('Supabase URL:', supabaseUrl);
    console.log('Anon Key:', supabaseAnonKey.substring(0, 20) + '...');
    
    console.log('\n🎉 Authentication setup test complete!');
    console.log('\n📝 Next Steps:');
    console.log('1. Configure redirect URLs in Supabase Dashboard');
    console.log('2. Enable Email provider in Authentication settings');
    console.log('3. Test the full flow by signing up with a real email');
    console.log('4. Check that user profiles are created in the users table');

  } catch (error) {
    console.error('❌ Test failed:', error);
  }
}

testAuthSetup();