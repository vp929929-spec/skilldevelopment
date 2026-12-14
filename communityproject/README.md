# SkillBridge

**SkillBridge – Build Skills, Shape Your Future**

A responsive full-stack platform for Indian students to learn industry-ready skills, explore verified internship links, take topic-specific quizzes, track progress and receive AI career guidance.

## Project structure

```text
communityproject/
├── frontend/
│   ├── index.html       # SPA shell and navigation
│   ├── styles.css       # Responsive UI, dark mode and components
│   └── app.js           # Routes, forms, filters, quizzes and chat
├── backend/
│   ├── server.js        # Express APIs, JWT auth, MySQL and AI proxy
│   ├── package.json     # Backend dependencies and scripts
│   ├── schema.sql       # Complete MySQL database schema
│   ├── seed.sql         # Demonstration courses, internships and quiz
│   └── .env.example     # Configuration template
└── README.md
```

## Features

- Premium responsive home page with a professional student-learning illustration
- 120 generated skill-development courses with level filters and course search
- Skill assessment, video learning, topic-specific quizzes and progress tracking
- Internship finder with search, location, work type and paid/unpaid filters
- Floating SkillBot interface with secure backend AI integration
- Student dashboard with enrolled courses, completed lessons, quiz scores and achievements
- Secure admin dashboard for courses, videos, quizzes, advertisements, internships and accounts
- Dark/light mode and mobile navigation
- Student registration/login with bcrypt password hashes and signed JWT sessions
- Student profile, saved internships, application history and progress-ready API
- Course, quiz, advertisement and internship administration endpoints
- Internship search filters and original application links
- Topic-specific video quiz with score, explanations and retake
- Secure AI API proxy (keys remain in backend environment)
- MySQL schema for users, courses, internships, applications, quizzes, progress, ads and contact messages
- Clearly labeled sample data in the frontend for immediate demonstration

## Local setup

### 1. Install prerequisites

- Node.js 18 or newer
- MySQL 8 or newer

### 2. Create the database

```bash
mysql -u root -p < backend/schema.sql
mysql -u root -p < backend/seed.sql
```

Create a dedicated MySQL user and grant access:

```sql
CREATE USER 'skillbridge'@'localhost' IDENTIFIED BY 'change-me';
GRANT ALL PRIVILEGES ON skillbridge.* TO 'skillbridge'@'localhost';
FLUSH PRIVILEGES;
```

### 3. Configure the backend

```bash
cd backend
cp .env.example .env
```

Set `DB_*`, a long random `JWT_SECRET`, and your AI provider values. `AI_API_KEY` is never sent to the frontend.

### 4. Install and run

```bash
npm install
npm start
```

Open `http://localhost:3000`. Express serves the frontend and API together.

## API overview

| Method | Endpoint | Purpose |
|---|---|---|
| POST | `/api/auth/register` | Register student |
| POST | `/api/auth/login` | Login and receive JWT |
| POST | `/api/auth/forgot` | Password reset request |
| GET/PUT | `/api/profile` | Read/update authenticated profile |
| GET/POST | `/api/courses` | List/add courses |
| PUT/DELETE | `/api/courses/:id` | Manage course |
| GET | `/api/internships` | Search approved, unexpired listings |
| POST | `/api/internships` | Submit listing for admin approval |
| PATCH | `/api/internships/:id/approval` | Approve/reject listing |
| PUT/DELETE | `/api/internships/:id` | Edit/delete listing |
| GET/POST | `/api/applications` | Application history/create |
| POST/DELETE | `/api/saved` | Save/remove internship |
| GET | `/api/quizzes/:id` | Load quiz |
| POST | `/api/quizzes/:id/attempt` | Submit attempt |
| PUT/DELETE | `/api/quizzes/:id` | Manage quiz |
| POST | `/api/contact` | Submit feedback |
| POST | `/api/assistant` | Secure AI proxy |
| GET | `/api/admin/analytics` | Admin analytics |
| GET | `/api/admin/students` | View student accounts |
| PATCH | `/api/admin/students/:id` | Manage student role |

Protected endpoints require `Authorization: Bearer <JWT>`. Admin endpoints require a user with `role='admin'`.

## Connecting real opportunities

The frontend deliberately labels demo entries as **Sample listing**. For production:

1. Replace frontend sample arrays with `GET /api/internships`.
2. Populate MySQL through admin APIs or a verified data-import service.
3. Only set `approval_status='approved'` after confirming the organization.
4. Keep `application_url` as the original application link.
5. Automatically remove listings after `deadline`; the API already excludes expired entries.
6. Recheck `last_updated` and remove stale listings.

Never scrape or show fake opportunities. Government/organization APIs or official feeds should be used with their terms.

## AI provider

The frontend sends chat messages to `/api/assistant`. The backend calls the configured OpenAI-compatible endpoint. Set:

```env
AI_API_KEY=...
AI_API_URL=https://api.openai.com/v1/chat/completions
AI_MODEL=gpt-4o-mini
```

The backend never exposes the key. Add provider-specific allowlisting and moderation for production.

## Deployment

### Render / Railway / similar Node host

1. Create a MySQL database and apply `schema.sql`/`seed.sql`.
2. Deploy the repository root or `backend/` as a Node service.
3. Set `NODE_ENV=production`, `PORT`, `DB_*`, `JWT_SECRET`, `AI_API_KEY`, `AI_API_URL`, `AI_MODEL`.
4. Set the start command to `npm start` from `backend/`.
5. Set `FRONTEND_ORIGIN` to the public origin.

The server serves `frontend/`, so no separate frontend build is required.

### Vercel / Netlify

The included server is designed for a persistent Node host. For serverless deployment, export the Express app and add platform-specific routing. Keep secrets in platform environment variables; do not put them in frontend code.

## Security notes

- Passwords are bcrypt-hashed.
- JWT secrets must be unique and private.
- Admin access is enforced on server endpoints.
- Rate limiting and Helmet are enabled.
- The AI key is backend-only.
- Use HTTPS, database backups and secret rotation in production.
- The frontend demo login is intentionally a local demonstration fallback; use backend authentication for real accounts.
