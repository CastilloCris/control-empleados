# Employee Management System

A modern, scalable web application for municipalities to manage employees, licenses, and digital records.

## Tech Stack

- **Frontend**: Next.js (App Router) with TypeScript
- **Styling**: Tailwind CSS
- **Backend**: Supabase (PostgreSQL, Auth, Storage)
- **Deployment**: Vercel

## Features

- Multi-tenant system (organizations)
- User authentication with Supabase Auth
- Employee CRUD operations
- License request and approval system
- Document upload and management
- Row Level Security (RLS) for data isolation

## Setup Instructions

### 1. Supabase Setup

1. Create a new project at [supabase.com](https://supabase.com)
2. Go to Project Settings > API to get your URL and keys
3. Update `.env.local` with your Supabase credentials:

```env
NEXT_PUBLIC_SUPABASE_URL=your_supabase_project_url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_supabase_anon_key
SUPABASE_SERVICE_ROLE_KEY=your_supabase_service_role_key
```

### 2. Database Schema

Run the SQL in `supabase/schema.sql` in your Supabase SQL Editor to create the tables and RLS policies.

### 3. Install Dependencies

```bash
npm install
```

### 4. Run Development Server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to view the application.

## Project Structure

```
app/
├── dashboard/
│   ├── employees/
│   │   └── page.tsx          # Employees CRUD
│   ├── layout.tsx            # Dashboard layout with sidebar
│   └── page.tsx              # Dashboard home
├── login/
│   └── page.tsx              # Login page
└── page.tsx                  # Root page (redirects to login/dashboard)

actions/
├── auth.ts                   # Authentication actions
└── employees.ts             # Employee CRUD actions

components/
└── sidebar.tsx              # Navigation sidebar

lib/
├── supabase.ts              # Client-side Supabase client
└── supabase-server.ts       # Server-side Supabase client

supabase/
└── schema.sql               # Database schema and RLS policies
```

## Deployment

Deploy to Vercel by connecting your GitHub repository. Make sure to add the environment variables in Vercel's dashboard.

## Security

- Row Level Security (RLS) ensures users can only access data from their organization
- Server Actions handle all business logic server-side
- Sensitive operations are never exposed to the client

## License

This project is licensed under the MIT License.
