// Manual Login Test Script
// Run this in browser console on login page

async function testLogin() {
    console.log('🧪 Starting login test...');
    
    // Test credentials
    const testEmail = 'test@example.com';
    const testPassword = 'TestPassword123!';
    
    console.log('📧 Test credentials:', { testEmail, testPassword });
    
    try {
        // Import Supabase client
        const { supabase } = await import('@/lib/supabase');
        
        console.log('1️⃣ Testing Supabase auth.signInWithPassword...');
        const { data, error } = await supabase.auth.signInWithPassword({
            email: testEmail,
            password: testPassword
        });
        
        if (error) {
            console.error('❌ Login failed:', error.message);
            console.log('💡 Possible issues:');
            console.log('   - User does not exist (try signup first)');
            console.log('   - Wrong password');
            console.log('   - Email not confirmed');
            return { success: false, error };
        }
        
        console.log('✅ Auth successful!', data.user?.email);
        
        console.log('2️⃣ Checking if user profile exists...');
        const userId = data.user?.id;
        
        // Check by auth_id first
        const { data: profile1, error: profileError1 } = await supabase
            .from('users')
            .select('*')
            .eq('auth_id', userId)
            .maybeSingle();
        
        if (profile1) {
            console.log('✅ User profile found (by auth_id):', profile1);
            return { success: true, user: data.user, profile: profile1 };
        }
        
        // Check by id
        const { data: profile2, error: profileError2 } = await supabase
            .from('users')
            .select('*')
            .eq('id', userId)
            .maybeSingle();
        
        if (profile2) {
            console.log('✅ User profile found (by id):', profile2);
            return { success: true, user: data.user, profile: profile2 };
        }
        
        console.error('❌ No user profile found!');
        console.log('💡 Creating user profile manually...');
        
        const username = data.user?.user_metadata?.username || 
                        data.user?.email?.split('@')[0] || 
                        'user_' + Date.now();
        
        const { data: newProfile, error: createError } = await supabase
            .from('users')
            .insert({
                id: userId,
                auth_id: userId,
                username: username,
                email: data.user?.email,
                avatar: `https://api.dicebear.com/7.x/avataaars/svg?seed=${username}`,
                created_at: new Date().toISOString(),
                updated_at: new Date().toISOString()
            })
            .select()
            .single();
        
        if (createError) {
            console.error('❌ Failed to create profile:', createError);
            return { success: false, error: createError };
        }
        
        console.log('✅ User profile created!', newProfile);
        return { success: true, user: data.user, profile: newProfile };
        
    } catch (err) {
        console.error('❌ Test failed:', err);
        return { success: false, error: err };
    }
}

// Run test
testLogin().then(result => {
    if (result.success) {
        console.log('🎉 LOGIN TEST PASSED!');
        console.log('You can now redirect to /home');
    } else {
        console.log('😞 LOGIN TEST FAILED');
        console.log('Check the errors above');
    }
});
