'use client';

import { useEffect, useState } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import { supabase } from '@/lib/supabase';
import { Loader2 } from 'lucide-react';

export default function AuthCallbackPage() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [status, setStatus] = useState<'loading' | 'success' | 'error'>('loading');
  const [message, setMessage] = useState('');

  useEffect(() => {
    const handleAuthCallback = async () => {
      try {
        // Handle the auth callback
        const { data, error } = await supabase.auth.getSession();
        
        if (error) {
          console.error('Auth callback error:', error);
          setStatus('error');
          setMessage(error.message);
          return;
        }

        if (data.session) {
          // User is authenticated - the trigger function will handle user creation
          console.log('[AUTH SUCCESS] User authenticated:', data.session.user.email);
          
          // Verify user profile was created by trigger
          const { data: profile, error: profileError } = await supabase
            .from('users')
            .select('id, username, email')
            .eq('auth_id', data.session.user.id)
            .maybeSingle();
          
          if (profileError) {
            console.error('[PROFILE ERROR] Failed to fetch user profile:', profileError);
            setStatus('error');
            setMessage(`Profile fetch error: ${profileError.message}`);
            return;
          }
          
          if (!profile) {
            console.log('[BYPASS] Trigger failed, creating user manually...');
            
            // BYPASS: Manually create user with only basic fields
            const username = data.session.user.user_metadata?.username || 
                           data.session.user.email?.split('@')[0] || 
                           'user_' + Date.now();
            
            const { data: newProfile, error: createError } = await supabase
              .from('users')
              .insert({
                id: data.session.user.id,
                auth_id: data.session.user.id,
                username: username,
                email: data.session.user.email,
                avatar: `https://api.dicebear.com/7.x/avataaars/svg?seed=${username}`,
                created_at: new Date().toISOString(),
                updated_at: new Date().toISOString()
              })
              .select('id, username, email')
              .single();
            
            if (createError) {
              console.error('[BYPASS ERROR] Manual user creation failed:', createError);
              setStatus('error');
              setMessage(`Failed to create profile: ${createError.message}`);
              return;
            }
            
            console.log('[BYPASS SUCCESS] User created manually:', newProfile);
          }
          
          console.log('[AUTH SUCCESS] User profile verified:', profile);
          setStatus('success');
          setMessage('Successfully signed in! Redirecting...');
          
          // Redirect to home after a short delay
          setTimeout(() => {
            router.push('/home');
          }, 2000);
        } else {
          setStatus('error');
          setMessage('No session found. Please try signing in again.');
        }
      } catch (error: any) {
        console.error('Callback handling error:', error);
        setStatus('error');
        setMessage(error.message || 'Authentication failed');
      }
    };

    handleAuthCallback();
  }, [router]);

  return (
    <div className="min-h-screen bg-gradient-to-br from-orange-50 via-white to-pink-50 flex items-center justify-center px-4">
      <div className="bg-white rounded-2xl shadow-xl p-8 max-w-md w-full text-center">
        {status === 'loading' && (
          <>
            <Loader2 className="w-8 h-8 animate-spin text-orange-500 mx-auto mb-4" />
            <h1 className="text-2xl font-bold text-gray-900 mb-2">Signing you in...</h1>
            <p className="text-gray-600">Please wait while we complete your authentication.</p>
          </>
        )}
        
        {status === 'success' && (
          <>
            <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <span className="text-2xl">✅</span>
            </div>
            <h1 className="text-2xl font-bold text-gray-900 mb-2">Welcome to Halo!</h1>
            <p className="text-gray-600">{message}</p>
          </>
        )}
        
        {status === 'error' && (
          <>
            <div className="w-16 h-16 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <span className="text-2xl">❌</span>
            </div>
            <h1 className="text-2xl font-bold text-gray-900 mb-2">Authentication Failed</h1>
            <p className="text-gray-600 mb-4">{message}</p>
            <button
              onClick={() => router.push('/')}
              className="px-6 py-3 bg-orange-500 text-white rounded-xl hover:bg-orange-600 transition-colors"
            >
              Try Again
            </button>
          </>
        )}
      </div>
    </div>
  );
}