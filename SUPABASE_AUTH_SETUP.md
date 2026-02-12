# Supabase Authentication Setup

## Required Configuration

### 1. Enable Email Auth Provider
In your Supabase Dashboard:
1. Go to Authentication → Providers
2. Enable "Email" provider
3. Disable "Confirm email" if you want instant access (optional)

### 2. Configure Redirect URLs
In your Supabase Dashboard:
1. Go to Authentication → URL Configuration
2. Add these redirect URLs:

**Site URL:**
```
http://localhost:3002
```

**Redirect URLs:**
```
http://localhost:3002/auth/callback
http://localhost:3003/auth/callback
```

### 3. Email Templates (Optional)
Go to Authentication → Email Templates to customize:
- Magic Link email template
- Confirmation email template

## Environment Variables
Your `.env.local` should have:
```env
NEXT_PUBLIC_SUPABASE_URL=https://zndeldrivkvugliqduvz.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=sb_publishable_6SpadNLfAraovkvfsvGiJw_iE-ICs2_
```

## How It Works

1. **User enters email/username** on landing page
2. **Magic link sent** to user's email via Supabase
3. **User clicks link** → redirected to `/auth/callback`
4. **Callback page** handles authentication and creates user profile
5. **User redirected** to `/home` with active session

## Testing

1. Fill out the "Join Halo" form with valid email
2. Check your email for the magic link
3. Click the link to complete authentication
4. Should redirect to `/home` with user session active

## Troubleshooting

- **"Invalid redirect URL"**: Add your localhost URL to Supabase redirect URLs
- **"Email not confirmed"**: Check if email confirmation is required in Auth settings
- **"User not found"**: The callback will create the user profile automatically