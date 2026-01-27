# Vercel Deployment Guide

Follow these steps to deploy your full-stack React app with Vercel.

## 1. Preparation
1. Ensure your code is pushed to a Git repository (GitHub, GitLab, or Bitbucket).
2. Make sure you have your Supabase URL and Anon Key ready.
3. If using AI features, have your OpenAI API Key ready.

## 2. Import Project to Vercel
1. Log in to [Vercel](https://vercel.com).
2. Click **"Add New..."** > **"Project"**.
3. Select your Git repository `Passion-Preservation-System`.
4. Click **"Import"**.

## 3. Configure Project
1. **Framework Preset**: Vercel should auto-detect "Vite". If not, select it.
2. **Root Directory**: Ensure it points to the root of your project (where `package.json` is).
3. **Build Command**: `vite build` (Default)
4. **Output Directory**: `dist` (Default)

## 4. Environment Variables
Expand the **"Environment Variables"** section and add:

| Key | Value |
|-----|-------|
| `VITE_SUPABASE_URL` | Your Supabase Project URL |
| `VITE_SUPABASE_ANON_KEY` | Your Supabase Anon Key |
| `OPENAI_API_KEY` | Your OpenAI API Key (for serverless functions) |

> [!IMPORTANT]
> Variables prefixed with `VITE_` are exposed to the browser. Sensitive keys like `OPENAI_API_KEY` should **NOT** start with `VITE_` and should only be accessed in server-side API routes (Vercel Functions).

## 5. Deploy
1. Click **"Deploy"**.
2. Wait for the build to complete.
3. Vercel will provide a production URL (e.g., `https://passion-monitor.vercel.app`).

## 6. Updates & Functions
- Any push to your `main` branch will trigger a re-deploy.
- API routes in `src/api` (if configured correctly with Vercel Rewrites or standard `api` directory) will serve as your backend endpoints for secure AI processing.

## Troubleshooting
- **404 on Refresh**: Since this is an SPA (Single Page App), you might need a `vercel.json` rewrite rule to direct all traffic to `index.html`.
  
  **vercel.json**:
  ```json
  {
    "rewrites": [{ "source": "/(.*)", "destination": "/index.html" }]
  }
  ```
