# Trading Duo

A Duolingo-style gamified trading education platform built with Next.js, TypeScript, PostgreSQL, and NextAuth.js.

## Features

- **Gamified Learning**: XP system, streaks, levels, and achievements
- **Interactive Lessons**: Structured content with quizzes for each lesson
- **Progress Tracking**: Track your learning journey and completed lessons
- **Leaderboard**: Compete with other learners
- **User Profiles**: View your stats and earned achievements
- **Responsive Design**: Works on desktop, tablet, and mobile devices

## Tech Stack

- **Frontend**: Next.js 16, React 19, TypeScript, Tailwind CSS
- **Backend**: Next.js API Routes
- **Database**: PostgreSQL with Prisma ORM
- **Authentication**: NextAuth.js with credentials provider
- **Deployment**: Vercel (recommended)

## Getting Started

### Prerequisites

- Node.js 18+ installed
- PostgreSQL database (local or cloud)

### Installation

1. Clone the repository:
```bash
git clone <your-repo-url>
cd trading-duo
```

2. Install dependencies:
```bash
npm install
```

3. Set up environment variables:
```bash
cp .env.example .env
```

Edit `.env` with your database URL and NextAuth secret:
```env
DATABASE_URL="postgresql://user:password@localhost:5432/trading_duo?schema=public"
NEXTAUTH_SECRET="your-secret-key-here"
NEXTAUTH_URL="http://localhost:3000"
```

Generate a secure NEXTAUTH_SECRET:
```bash
openssl rand -base64 32
```

4. Set up the database:
```bash
npm run db:push
npm run db:seed
```

5. Run the development server:
```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Database Schema

The application uses the following main models:

- **User**: User accounts with gamification stats (XP, streak, level, hearts)
- **Lesson**: Trading lessons with content and categories
- **Quiz**: Quizzes for each lesson
- **LessonProgress**: Track user progress through lessons
- **QuizAttempt**: Record quiz attempts and results
- **Achievement**: Gamification achievements
- **UserAchievement**: Track earned achievements
- **DailyProgress**: Track daily learning activity

## API Routes

- `POST /api/auth/register` - Register new user
- `GET/POST /api/auth/[...nextauth]` - NextAuth authentication
- `GET /api/lessons` - Get all lessons with user progress
- `GET /api/lessons/[id]` - Get specific lesson with quiz
- `POST /api/lessons/[id]/quiz` - Submit quiz answer
- `POST /api/lessons/[id]/complete` - Mark lesson as complete
- `GET /api/leaderboard` - Get top users by XP
- `GET /api/profile` - Get user profile with achievements

## Pages

- `/` - Dashboard with learning path
- `/auth/signin` - Sign in page
- `/auth/signup` - Sign up page
- `/lesson/[id]` - Lesson view with quiz
- `/practice` - Practice mode (coming soon)
- `/leaderboard` - Leaderboard
- `/profile` - User profile with achievements

## Development

### Database Commands

```bash
# Push schema changes to database
npm run db:push

# Seed database with initial data
npm run db:seed

# Generate Prisma client
npx prisma generate
```

### Building for Production

```bash
npm run build
npm start
```

## Deployment

### Vercel (Recommended)

1. Push your code to GitHub
2. Import project in Vercel
3. Add environment variables in Vercel dashboard:
   - `DATABASE_URL` - Your PostgreSQL connection string
   - `NEXTAUTH_SECRET` - Generate with `openssl rand -base64 32`
   - `NEXTAUTH_URL` - Your Vercel domain
4. Deploy!

For production database, consider using:
- Supabase (free tier available)
- Neon (serverless PostgreSQL)
- Railway
- AWS RDS

## License

MIT
