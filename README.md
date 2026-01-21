# 2026 To-Do App

A personal web application for tracking 2026 goals and to-dos across three life buckets: **Kids**, **Me**, and **Entire Family**.

## Features

- **Three-column layout** for organizing tasks by bucket (responsive on mobile)
- **Inline editing** for all fields - just click to edit
- **Items and Steps** - items can have optional steps for breaking down larger goals
- **Due dates** - optional dates for items and steps
- **Simple completion tracking** - checkbox to mark items/steps complete
- **Auto-sorting** - incomplete items first, then by due date
- **Visual feedback** - completed items are greyed out with strikethrough

## Tech Stack

- **Frontend**: React + TypeScript + Vite
- **Backend**: Supabase (PostgreSQL)
- **Styling**: Pure CSS (no frameworks)

## Setup Instructions

### 1. Prerequisites

- Node.js (v18 or higher)
- A Supabase account (free tier works great)

### 2. Clone and Install

```bash
git clone <your-repo-url>
cd er-do
npm install
```

### 3. Set Up Supabase

#### Create a Supabase Project

1. Go to [supabase.com](https://supabase.com) and create a new project
2. Wait for the project to finish setting up

#### Run the SQL Schema

In your Supabase project dashboard:
1. Go to **SQL Editor**
2. Create a new query
3. Copy and paste this schema:

```sql
-- Items table
create table items (
  id uuid primary key default gen_random_uuid(),
  bucket text not null check (bucket in ('kids', 'me', 'family')),
  title text not null,
  due_date date,
  is_complete boolean not null default false,
  created_at timestamptz not null default now()
);

-- Steps table
create table steps (
  id uuid primary key default gen_random_uuid(),
  item_id uuid not null references items(id) on delete cascade,
  title text not null,
  description text,
  due_date date,
  is_complete boolean not null default false,
  created_at timestamptz not null default now()
);

-- Index for faster queries
create index idx_items_bucket on items(bucket);
create index idx_steps_item_id on steps(item_id);
```

4. Run the query (Cmd/Ctrl + Enter)

#### Get Your Supabase Credentials

1. In your Supabase project, go to **Settings** → **API**
2. Find your **Project URL** and **anon/public key**

### 4. Configure Environment Variables

Create a `.env` file in the root directory:

```bash
cp .env.example .env
```

Edit `.env` and add your Supabase credentials:

```env
VITE_SUPABASE_URL=your_supabase_project_url
VITE_SUPABASE_ANON_KEY=your_supabase_anon_key
```

### 5. Run the App

```bash
npm run dev
```

Open [http://localhost:5173](http://localhost:5173) in your browser.

## Usage Guide

### Creating Items

- Type in the input at the top of any bucket and press Enter
- Items appear in that bucket automatically

### Editing

- **Title**: Click on the title to edit
- **Due date**: Click on the date to edit
- **Description** (steps only): Click on the description to edit

### Adding Steps

- Type in the "+ Add step..." input below an item and press Enter
- Steps appear indented under their parent item

### Completing Items/Steps

- Click the checkbox to mark as complete
- Completed items automatically sort to the bottom and appear greyed out

### Deleting

- Click the trash icon (🗑️)
- Items with steps will prompt for confirmation
- Deleting an item automatically deletes its steps

## Deployment

### Vercel

```bash
npm install -g vercel
vercel
```

Add your environment variables in the Vercel dashboard.

### Netlify

```bash
npm run build
```

Drag the `dist` folder to [Netlify Drop](https://app.netlify.com/drop).
Add environment variables in Site Settings → Environment Variables.

## Data Model

### Items Table

| Field | Type | Description |
|-------|------|-------------|
| id | UUID | Auto-generated |
| bucket | Enum | `kids`, `me`, or `family` |
| title | String | Item title |
| due_date | Date | Optional due date |
| is_complete | Boolean | Completion status |
| created_at | Timestamp | Auto-generated |

### Steps Table

| Field | Type | Description |
|-------|------|-------------|
| id | UUID | Auto-generated |
| item_id | UUID | Foreign key to Items |
| title | String | Step title |
| description | String | Optional description |
| due_date | Date | Optional due date |
| is_complete | Boolean | Completion status |
| created_at | Timestamp | Auto-generated |

## Project Structure

```
src/
├── components/
│   ├── BucketColumn.tsx      # Column for each bucket
│   ├── BucketColumn.css
│   ├── ItemComponent.tsx     # Item with steps
│   ├── ItemComponent.css
│   ├── StepComponent.tsx     # Individual step
│   └── StepComponent.css
├── lib/
│   └── supabase.ts           # Supabase client
├── types/
│   └── index.ts              # TypeScript types
├── App.tsx                   # Main app component
├── App.css
├── main.tsx                  # Entry point
└── index.css                 # Global styles
```

## License

MIT
