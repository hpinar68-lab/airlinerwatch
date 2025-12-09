# AirlinerWatch

Aviation news aggregator inspired by Techmeme - aggregating news from 50+ trusted aviation sources.

🌐 **Live Site**: [airlinerwatch.com](https://airlinerwatch.com)

## Features

- **Lead Stories**: Curated top stories selected by editors
- **Chronological Feed**: Latest aviation news in real-time
- **50+ Sources**: Comprehensive coverage from major aviation outlets
- **Admin Panel**: Easy management of lead stories and sources
- **Auto-Refresh**: News fetched every 15 minutes via Vercel Cron

## Tech Stack

- **Framework**: Next.js 14 (App Router)
- **Styling**: Tailwind CSS
- **Database**: Supabase (PostgreSQL)
- **Deployment**: Vercel
- **RSS Parsing**: rss-parser

## Getting Started

### Prerequisites

- Node.js 18+
- npm or yarn
- Supabase account
- Vercel account

### 1. Clone and Install

```bash
git clone https://github.com/yourusername/airlinerwatch.git
cd airlinerwatch
npm install
```

### 2. Setup Supabase

1. Create a new project at [supabase.com](https://supabase.com)
2. Run the migrations:
   - Go to SQL Editor in Supabase Dashboard
   - Execute `supabase/migrations/001_initial_schema.sql`
   - Execute `supabase/migrations/002_rls_policies.sql`
3. Seed the data:
   - Execute `supabase/seed.sql` to add 50+ aviation sources
4. Create an admin user:
   - Go to Authentication > Users
   - Create a user with email/password
   - Note the user's UUID
   - Run this SQL:
   ```sql
   INSERT INTO admin_users (user_id, email, name, role)
   VALUES ('your-user-uuid', 'your@email.com', 'Your Name', 'admin');
   ```

### 3. Environment Variables

Create `.env.local`:

```env
NEXT_PUBLIC_SUPABASE_URL=your_supabase_url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_supabase_anon_key
SUPABASE_SERVICE_ROLE_KEY=your_service_role_key
CRON_SECRET=generate_a_random_secret
NEXT_PUBLIC_SITE_URL=http://localhost:3000
```

### 4. Run Development Server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000)

## Deployment to Vercel

### 1. Push to GitHub

```bash
git init
git add .
git commit -m "Initial commit"
git remote add origin https://github.com/yourusername/airlinerwatch.git
git push -u origin main
```

### 2. Import to Vercel

1. Go to [vercel.com](https://vercel.com)
2. Click "Import Project"
3. Select your GitHub repository
4. Add environment variables:
   - `NEXT_PUBLIC_SUPABASE_URL`
   - `NEXT_PUBLIC_SUPABASE_ANON_KEY`
   - `SUPABASE_SERVICE_ROLE_KEY`
   - `CRON_SECRET`
   - `NEXT_PUBLIC_SITE_URL=https://airlinerwatch.com`

### 3. Configure Custom Domain

1. In Vercel, go to Settings > Domains
2. Add `airlinerwatch.com`
3. Follow DNS configuration instructions

### 4. Verify Cron Job

The cron job is configured in `vercel.json` to run every 15 minutes:

```json
{
  "crons": [
    {
      "path": "/api/cron/fetch-news",
      "schedule": "*/15 * * * *"
    }
  ]
}
```

## Project Structure

```
airlinerwatch/
├── src/
│   ├── app/
│   │   ├── page.tsx           # Homepage
│   │   ├── admin/             # Admin panel pages
│   │   └── api/               # API routes
│   ├── components/
│   │   ├── ui/                # Reusable UI components
│   │   ├── public/            # Public site components
│   │   └── admin/             # Admin panel components
│   ├── lib/
│   │   ├── supabase/          # Database clients
│   │   ├── fetchers/          # RSS parsing & news fetching
│   │   └── utils/             # Utility functions
│   ├── hooks/                 # React hooks
│   └── types/                 # TypeScript types
├── supabase/
│   ├── migrations/            # Database schema
│   └── seed.sql               # Initial data
└── public/                    # Static assets
```

## Admin Panel

Access at `/admin/login`

Features:
- **Dashboard**: Stats and quick actions
- **Lead Stories**: Select up to 6 featured stories
- **Sources**: Manage RSS feeds (add, edit, disable)

## API Endpoints

| Endpoint | Method | Description |
|----------|--------|-------------|
| `/api/stories` | GET | Get stories (paginated) |
| `/api/lead-stories` | GET | Get current lead stories |
| `/api/lead-stories` | POST | Set a story as lead |
| `/api/lead-stories` | DELETE | Remove lead status |
| `/api/sources` | GET | List all sources |
| `/api/sources` | POST | Add new source |
| `/api/sources` | PUT | Update source |
| `/api/sources` | DELETE | Delete source |
| `/api/cron/fetch-news` | GET/POST | Trigger news fetch |

## RSS Sources

The project includes 50+ aviation news sources:

- **Major News**: Simple Flying, The Points Guy, FlightGlobal
- **Industry**: Aviation Week, CAPA, Routes Online
- **Enthusiast**: AirlineGeeks, AVweb, Airline Reporter
- **Business Aviation**: BJT, Corporate Jet Investor
- **Cargo**: Air Cargo World, Freightwaves

See `supabase/seed.sql` for the complete list.

## License

MIT License - see LICENSE file for details.

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Submit a pull request

---

Built with ✈️ by AirlinerWatch Team
