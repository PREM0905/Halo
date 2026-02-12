# 🧪 LOGIN TEST GUIDE

## ✅ QUICK TEST (No Setup Required)

### Dev Mode Test Login
The login page now has a **built-in test user** that works immediately:

1. **Go to:** http://localhost:3002/auth/login
2. **Enter credentials:**
   - Email: `test@test.com`
   - Password: `test123`
3. **Click "Sign In"**
4. **Result:** Instantly logged in and redirected to `/home`

**How it works:**
- Creates a test user in browser localStorage
- No database required
- No email confirmation needed
- Perfect for testing UI/UX flow

---

## 🔐 Real Supabase Auth Test

### Option 1: Magic Link Signup (Recommended)
1. Go to http://localhost:3002
2. Click "Enter Your Halo"
3. Fill in:
   - Username: `realuser`
   - Email: `youremail@example.com` (use real email)
4. Click "Send Magic Link"
5. Check email for magic link
6. Click link → Should redirect to `/home`
7. Now you can login with that email at `/auth/login`

### Option 2: Password Signup
1. Go to http://localhost:3002/auth/register
2. Fill in:
   - Username: `myusername`
   - Email: `myemail@example.com`
   - Password: `YourPassword123!`
3. Submit
4. Check email for confirmation
5. After confirming, login at `/auth/login`

---

## 🐛 Troubleshooting Login Issues

### Issue 1: "Invalid login credentials"
**Cause:** User doesn't exist or wrong password

**Fix:**
```bash
# Option A: Use dev mode test login (test@test.com / test123)
# Option B: Create user via signup first
```

### Issue 2: "User profile not found"
**Cause:** Auth user exists but no profile in `users` table

**Fix:** The app now has automatic bypass - it will create the profile automatically!

**Check in browser console:**
- Should see `[BYPASS] Trigger failed, creating user manually...`
- Then `[BYPASS SUCCESS] User created manually:`

### Issue 3: "Email not confirmed"
**Cause:** Supabase requires email confirmation

**Fix:**
1. Check your email inbox
2. Click confirmation link
3. OR use dev mode test login (no confirmation needed)

### Issue 4: Login works but redirects to login again
**Cause:** Auth state not persisting

**Fix:** Check browser console for errors, make sure AuthContext is loading user properly

---

## 🔍 Debug Commands

### Check if user exists in database:
```sql
-- Run in Supabase SQL Editor
SELECT u.*, au.email as auth_email, au.confirmed_at
FROM users u
LEFT JOIN auth.users au ON au.id = u.auth_id
WHERE u.email = 'your-email@example.com';
```

### Check auth state in browser console:
```javascript
// Run in browser console on any page
import('@/lib/supabase').then(({ supabase }) => {
  supabase.auth.getSession().then(({ data }) => {
    console.log('Auth session:', data.session);
    console.log('User:', data.session?.user);
  });
});
```

---

## ✅ Test Checklist

- [ ] Dev mode login works (`test@test.com` / `test123`)
- [ ] Dev mode redirects to `/home`
- [ ] Home page shows test user info
- [ ] Can navigate around app
- [ ] Logout works
- [ ] Can login again

---

## 🎯 Current State

**Login page:** http://localhost:3002/auth/login

**Features:**
- ✅ Dev mode test login (instant, no setup)
- ✅ Real Supabase auth (email/password)
- ✅ Automatic profile creation (bypass if trigger fails)
- ✅ Visual indicators for dev mode
- ✅ Error handling
- ✅ Loading states

**Test it now!**
