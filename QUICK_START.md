# Quick Start Guide

## Prerequisites
- Node.js 18+ installed
- Supabase account with a PostgreSQL database created
- Database URL from Supabase (PostgreSQL connection string)

## 1. Clone and Install

```bash
cd db-case
npm install
```

## 2. Set Up Environment Variables

Create `.env.local` in the root directory:

```bash
# Database connection - Get from Supabase Project Settings > Database
DATABASE_URL=postgresql://postgres:[password]@[project-ref].supabase.co:5432/postgres

# Optional: Supabase Auth Keys (if using auth in future)
NEXT_PUBLIC_SUPABASE_URL=https://[project-ref].supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_anon_key
SUPABASE_SERVICE_ROLE_KEY=your_service_role_key
```

## 3. Run Database Migrations

```bash
npm run db:generate
npm run db:migrate
```

This will:
- Create the `users` table
- Create the `categories` table
- Create the `tasks` table
- Set up all foreign keys and indices

## 4. Start Development Server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## 5. Start Using the App

The app comes with a demo user (`demo-user-123`). In the UI:

1. **Create Categories** - Add task categories in the sidebar
2. **Create Tasks** - Create tasks with title, description, priority, and due date
3. **Manage Tasks** - Check off completed tasks, delete tasks
4. **Filter Tasks** - Filter by status, category, or search by title
5. **View Overdue** - Check the "Show only overdue tasks" option to see overdue items

## Available Scripts

```bash
# Development
npm run dev          # Start dev server (http://localhost:3000)

# Production
npm run build        # Build for production
npm start            # Start production server

# Database
npm run db:generate  # Generate migration based on schema changes
npm run db:migrate   # Apply migrations to database
npm run db:studio    # Open Drizzle Studio for visual database management
```

## Project Structure

```
src/
├── app/
│   ├── api/                    # API endpoints
│   │   ├── tasks/route.ts      # Task CRUD operations
│   │   └── categories/route.ts # Category CRUD operations
│   ├── globals.css             # Styles
│   ├── layout.tsx              # Root layout
│   └── page.tsx                # Main application
├── components/ui/              # UI components (button, card, input, etc.)
├── db/
│   ├── schema.ts               # Database schema
│   ├── db.ts                   # Database connection
│   └── migrations/             # Migration files
└── lib/utils.ts                # Utility functions
```

## API Endpoints

### Tasks
- `GET /api/tasks?userId=...` - Get all tasks (supports filters)
- `POST /api/tasks` - Create task
- `PUT /api/tasks/:id` - Update task
- `DELETE /api/tasks/:id` - Delete task

### Categories
- `GET /api/categories?userId=...` - Get all categories
- `POST /api/categories` - Create category
- `PUT /api/categories/:id` - Update category
- `DELETE /api/categories/:id` - Delete category

## Database Tables

### Users
```
id (UUID)
email (VARCHAR, unique)
name (VARCHAR)
created_at, updated_at
```

### Categories
```
id (UUID)
user_id (UUID) → users.id
name (VARCHAR)
description (TEXT)
color (VARCHAR) - hex color code
created_at, updated_at
```

### Tasks
```
id (UUID)
user_id (UUID) → users.id
category_id (UUID) → categories.id (optional)
title (VARCHAR)
description (TEXT)
priority (VARCHAR) - low/medium/high/urgent
status (VARCHAR) - pending/in_progress/completed
due_date (TIMESTAMP)
completed_at (TIMESTAMP)
created_at, updated_at
```

## Troubleshooting

### Database Connection Error
- Check `DATABASE_URL` in `.env.local`
- Ensure Supabase project is active
- Verify network connectivity

### Migration Error
- Ensure database URL is correct
- Check that migrations haven't been applied already
- Use `npm run db:studio` to visualize current state

### Build Error
- Clear `.next` folder: `rm -rf .next`
- Reinstall dependencies: `npm install`
- Check TypeScript errors: `npx tsc --noEmit`

## Next Steps

1. Customize the demo user ID to use real authentication
2. Add user authentication (Supabase Auth or other)
3. Implement additional features (reminders, sharing, etc.)
4. Deploy to Vercel or other hosting

## Documentation

- [Full README](./README.md)
- [Implementation Summary](./IMPLEMENTATION_SUMMARY.md)
- [Next.js Docs](https://nextjs.org/docs)
- [Drizzle Docs](https://orm.drizzle.team)
- [shadcn/ui Docs](https://ui.shadcn.com)
- [Supabase Docs](https://supabase.com/docs)
