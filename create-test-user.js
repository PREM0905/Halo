import { supabase } from './lib/supabase';

async function createTestUser() {
    console.log('🧪 Creating test user...');
    
    const testEmail = 'test@example.com';
    const testPassword = 'TestPassword123!';
    const testUsername = 'testuser';
    
    try {
        // Step 1: Sign up user
        console.log('1️⃣ Signing up user...');
        const { data: signUpData, error: signUpError } = await supabase.auth.signUp({
            email: testEmail,
            password: testPassword,
            options: {
                data: {
                    username: testUsername,
                    display_name: testUsername
                },
                emailRedirectTo: `${window.location.origin}/auth/callback`
            }
        });
        
        if (signUpError) {
            console.error('❌ Signup error:', signUpError);
            return;
        }
        
        console.log('✅ Signup successful!', signUpData.user?.email);
        
        // Step 2: Wait for trigger to create profile
        console.log('2️⃣ Waiting for trigger to create profile...');
        await new Promise(resolve => setTimeout(resolve, 2000));
        
        // Step 3: Check if profile exists
        console.log('3️⃣ Checking for user profile...');
        const { data: profile, error: profileError } = await supabase
            .from('users')
            .select('*')
            .eq('auth_id', signUpData.user?.id)
            .maybeSingle();
        
        if (profile) {
            console.log('✅ Profile exists!', profile);
        } else {
            console.log('⚠️ Profile not found, creating manually...');
            
            const { data: newProfile, error: createError } = await supabase
                .from('users')
                .insert({
                    id: signUpData.user?.id,
                    auth_id: signUpData.user?.id,
                    username: testUsername,
                    email: testEmail,
                    avatar: `https://api.dicebear.com/7.x/avataaars/svg?seed=${testUsername}`,
                    created_at: new Date().toISOString(),
                    updated_at: new Date().toISOString()
                })
                .select()
                .single();
            
            if (createError) {
                console.error('❌ Create profile error:', createError);
                return;
            }
            
            console.log('✅ Profile created!', newProfile);
        }
        
        console.log('🎉 TEST USER READY!');
        console.log('📧 Email:', testEmail);
        console.log('🔑 Password:', testPassword);
        console.log('👤 Username:', testUsername);
        console.log('');
        console.log('⚠️ IMPORTANT: Check your email for confirmation link!');
        console.log('After confirming, you can login at /auth/login');
        
    } catch (error) {
        console.error('❌ Error:', error);
    }
}

// Run it
createTestUser();
