# AdaptSW

AdaptSW is a Next.js web application for social workers, school social workers, and IIC clinicians. Version 1 includes a professional dashboard, AI-assisted clinical documentation tools, a resource library, user authentication, and Supabase-backed document storage.

## Stack

- Next.js App Router
- React
- Tailwind CSS
- Supabase Auth and database
- OpenAI API integration
- Word and PDF export utilities

## Getting Started

1. Install dependencies:

   ```bash
   npm install
   ```

2. Copy environment variables:

   ```bash
   cp .env.example .env.local
   ```

3. Fill in `.env.local`.

4. Run the development server:

   ```bash
   npm run dev
   ```

5. Open `http://localhost:3000`.

## Database

Run `supabase/schema.sql` in your Supabase SQL editor. The schema creates user profiles, saved documents, generated notes, session plans, social histories, and resource records with row-level security.

## OpenAI

The app uses `/api/generate` to call OpenAI. Set `OPENAI_API_KEY` and optionally `OPENAI_MODEL`. If no model is provided, it defaults to `gpt-4.1-mini`.

