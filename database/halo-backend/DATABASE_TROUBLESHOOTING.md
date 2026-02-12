# Database Connection Troubleshooting

## Error: "Tenant or user not found"

This error usually means one of the following:

### 1. **Get the correct connection string from Supabase**

1. Go to [Supabase Dashboard](https://supabase.com/dashboard)
2. Select your project (zndeldrivkvugliqduvz)
3. Click **Connect** (top right) or go to **Settings** → **Database**
4. Under **Connection string**, select:
   - **Session mode** (recommended for Node.js) – port 5432
   - Or **Direct connection** – if you have IPv6

5. Copy the string and replace `[YOUR-PASSWORD]` with your **database password**
   - If your password contains `@`, encode it as `%40` (e.g. `pass@word` → `pass%40word`)

### 2. **Try Direct connection (alternative)**

If the pooler fails, use the Direct connection:

```
postgresql://postgres:[YOUR-PASSWORD]@db.zndeldrivkvugliqduvz.supabase.co:5432/postgres?sslmode=require
```

### 3. **Project might be paused**

Free-tier Supabase projects pause after ~7 days of inactivity.  
Check the dashboard – if it’s paused, click **Restore project**.

### 4. **Check database password**

1. Supabase Dashboard → **Settings** → **Database**
2. Under **Database password**, use **Reset database password** if needed
3. Update `DATABASE_URL` in `.env` with the new password (URL-encode special characters)

### 5. **SSL is required**

The backend is configured to use SSL. If you see SSL errors, add `?sslmode=require` to the connection string.

### Quick test

From your project folder:

```bash
# Replace with your actual connection string
npx pg-connection-string "postgresql://postgres.zndeldrivkvugliqduvz:YOUR_PASSWORD@aws-0-ap-south-1.pooler.supabase.com:5432/postgres?sslmode=require"
```

Or connect with a tool like [pgAdmin](https://www.pgadmin.org/) or [DBeaver](https://dbeaver.io/) to confirm the credentials.
