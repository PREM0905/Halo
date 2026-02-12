# Halo Backend

Scalable backend API for Halo - a location-based social platform.

## 🚀 Tech Stack

- **Framework:** Fastify
- **Database:** PostgreSQL (Supabase)
- **Cache:** Redis (with memory fallback)
- **Real-time:** Socket.IO
- **Jobs:** BullMQ
- **Storage:** S3 / Cloudflare R2
- **Auth:** JWT + Refresh Tokens

## 📁 Project Structure

```
halo-backend/
├── src/
│   ├── app.js                 # Fastify app initialization
│   ├── server.js              # Server entry point
│   │
│   ├── config/
│   │   ├── env.js             # Environment validation
│   │   ├── db.js              # PostgreSQL connection
│   │   ├── redis.js           # Redis client
│   │   ├── s3.js              # S3/R2 configuration
│   │   └── supabase.js        # Supabase client
│   │
│   ├── modules/
│   │   ├── auth/              # Authentication
│   │   │   ├── auth.routes.js
│   │   │   ├── auth.controller.js
│   │   │   └── auth.service.js
│   │   │
│   │   ├── users/             # User management
│   │   ├── followers/         # Social graph
│   │   ├── circles/           # Location-based groups
│   │   └── messages/          # Chat system
│   │
│   ├── socket/
│   │   └── index.js           # Socket.IO setup
│   │
│   ├── jobs/
│   │   ├── queue.js           # BullMQ queues
│   │   └── worker.js          # Background workers
│   │
│   ├── utils/
│   │   ├── jwt.js             # JWT utilities
│   │   ├── password.js        # Password hashing
│   │   ├── response.js        # Response helpers
│   │   └── validators.js      # Input validation
│   │
│   └── middleware/
│       ├── auth.middleware.js  # Auth guard
│       └── rateLimit.js        # Rate limiting
│
├── migrations/                 # Database migrations
├── .env                        # Environment variables
├── .env.example                # Environment template
├── package.json
└── README.md
```

## 🛠️ Setup

### 1. Install Dependencies

```bash
cd halo-backend
npm install
```

### 2. Configure Environment

Copy `.env.example` to `.env` and fill in your values:

```env
# Server
PORT=4000
NODE_ENV=development

# Database (Supabase)
DATABASE_URL=postgresql://postgres.[PROJECT_REF]:[PASSWORD]@aws-0-[REGION].pooler.supabase.com:6543/postgres

# Supabase
SUPABASE_URL=https://zndeldrivkvugliqduvz.supabase.co
SUPABASE_ANON_KEY=your_anon_key

# JWT
JWT_SECRET=your-secret-key-min-32-chars
JWT_REFRESH_SECRET=your-refresh-secret-min-32-chars
```

### 3. Run Database Migration

In Supabase SQL Editor, run:
```sql
-- migrations/001_add_refresh_tokens.sql
```

### 4. Start the Server

```bash
# Development
npm run dev

# Production
npm start
```

### 5. Start Worker (Optional)

For background jobs:
```bash
npm run worker
```

## 📡 API Endpoints

### Authentication

| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/auth/register` | Register new user |
| POST | `/auth/login` | Login user |
| POST | `/auth/refresh` | Refresh access token |
| POST | `/auth/logout` | Logout (invalidate refresh token) |
| GET | `/auth/me` | Get current user |

### Users

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/users/me` | Get my profile |
| PUT | `/users/me` | Update my profile |
| GET | `/users/:id` | Get user by ID/username |
| GET | `/users/search?q=` | Search users |
| GET | `/users/me/notifications` | Get notifications |

### Followers

| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/users/:id/follow` | Follow user |
| DELETE | `/users/:id/follow` | Unfollow user |
| GET | `/users/:id/followers` | Get user's followers |
| GET | `/users/:id/following` | Get who user follows |

### Circles

| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/circles` | Create circle |
| GET | `/circles/nearby?lat=&lng=` | Find nearby circles |
| GET | `/circles/my` | Get my circles |
| GET | `/circles/:id` | Get circle details |
| POST | `/circles/:id/join` | Join circle |
| DELETE | `/circles/:id/leave` | Leave circle |

### Messages

| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/circles/:id/messages` | Send message |
| GET | `/circles/:id/messages` | Get messages |
| POST | `/messages/:id/reactions` | Add reaction |
| DELETE | `/messages/:id/reactions/:emoji` | Remove reaction |

## 🔌 Socket.IO Events

### Client → Server

| Event | Payload | Description |
|-------|---------|-------------|
| `join-circle` | `circleId` | Join a circle room |
| `leave-circle` | `circleId` | Leave a circle room |
| `send-message` | `{ circleId, content, ... }` | Send a message |
| `typing-start` | `{ circleId }` | Start typing indicator |
| `typing-stop` | `{ circleId }` | Stop typing indicator |
| `add-reaction` | `{ messageId, emoji, circleId }` | Add reaction |

### Server → Client

| Event | Payload | Description |
|-------|---------|-------------|
| `new-message` | Message object | New message received |
| `user-joined` | `{ userId, username }` | User joined circle |
| `user-left` | `{ userId }` | User left circle |
| `user-typing` | `{ userId, username }` | User is typing |
| `reaction-added` | `{ messageId, reactions }` | Reaction added |
| `notification` | Notification object | New notification |

## 🔐 Authentication Flow

1. **Register/Login** → Returns `accessToken` + `refreshToken`
2. **Access Token** → Short-lived (15min), used for API requests
3. **Refresh Token** → Long-lived (30d), stored in DB
4. **Refresh** → Exchange refresh token for new token pair
5. **Logout** → Invalidates refresh token

## 📦 Environment Variables

| Variable | Required | Description |
|----------|----------|-------------|
| `PORT` | No | Server port (default: 4000) |
| `NODE_ENV` | No | Environment (development/production) |
| `DATABASE_URL` | Yes | PostgreSQL connection string |
| `SUPABASE_URL` | No | Supabase project URL |
| `SUPABASE_ANON_KEY` | No | Supabase anon key |
| `REDIS_URL` | No | Redis connection URL |
| `JWT_SECRET` | Yes | Access token secret |
| `JWT_REFRESH_SECRET` | Yes | Refresh token secret |
| `S3_ENDPOINT` | No | S3/R2 endpoint |
| `S3_ACCESS_KEY` | No | S3 access key |
| `S3_SECRET_KEY` | No | S3 secret key |
| `S3_BUCKET` | No | S3 bucket name |

## 🏗️ Development

### Run in Development

```bash
npm run dev
```

### Run Worker

```bash
npm run worker
```

### Test Endpoints

```bash
# Health check
curl http://localhost:4000/health

# Register
curl -X POST http://localhost:4000/auth/register \
  -H "Content-Type: application/json" \
  -d '{"username":"testuser","email":"test@example.com","password":"Password123"}'

# Login
curl -X POST http://localhost:4000/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"test@example.com","password":"Password123"}'
```

## 🚀 Deployment

### Requirements

- Node.js 18+
- PostgreSQL (Supabase)
- Redis (optional, for caching)

### Production

```bash
NODE_ENV=production npm start
```

### Docker

```dockerfile
FROM node:18-alpine
WORKDIR /app
COPY package*.json ./
RUN npm ci --only=production
COPY . .
EXPOSE 4000
CMD ["npm", "start"]
```

## 📊 Monitoring

- **Health Check:** `GET /health`
- **Logs:** Pino logger (JSON in production)
- **Metrics:** Add Prometheus/Grafana for production

## 🔒 Security

- JWT authentication
- Password hashing (bcrypt)
- Rate limiting
- CORS configuration
- Input validation/sanitization
- SQL injection prevention (parameterized queries)

## 📝 License

MIT
