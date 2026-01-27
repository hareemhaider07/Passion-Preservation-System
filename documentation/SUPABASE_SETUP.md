# Supabase Setup Guide

Follow these steps to configure your backend for the Passion Preservation System.

## 1. Create Supabase Project
1. Go to [Supabase Dashboard](https://supabase.com/dashboard) and sign in.
2. Click **"New Project"**.
3. Choose your organization, enter a name (e.g., `PassionMonitor`), and set a strong password.
4. Select a region close to your users.
5. Click **"Create new project"**.

## 2. Database Setup
1. Once your project is ready, go to the **SQL Editor** (icon on the left sidebar).
2. Click **"New Query"**.
3. Open the file `supabase_schema.sql` from the artifacts.
4. Copy the entire content and paste it into the SQL Editor.
5. Click **"Run"** to create all tables, policies, and triggers.

## 3. Authentication Settings
1. Go to **Authentication** > **Providers** in the sidebar.
2. **Email**: Ensure "Email" is enabled.
   - (Optional) Disable "Confirm email" for faster testing in development.
3. **Google OAuth** (Optional but recommended):
   - Enable "Google".
   - You will need a Client ID and Secret from the [Google Cloud Console](https://console.cloud.google.com/).
   - Add the "Redirect URL" provided by Supabase to your Google credentials.
4. **GitHub OAuth**:
   - Enable "GitHub".
   - Create a new OAuth App in GitHub Developer Settings.
   - Copy Client ID and Secret back to Supabase.

## 4. Get API Keys
1. Go to **Project Settings** (gear icon) > **API**.
2. Copy the **Project URL**.
3. Copy the **anon public** key.

## 5. Local Environment Configuration
1. In your project root, create a file named `.env.local` (or duplicate `.env.example` if available).
2. Add your keys:

```env
VITE_SUPABASE_URL=your_project_url
VITE_SUPABASE_ANON_KEY=your_anon_key
```

## 6. Real-time Subscription (Optional Check)
1. Go to **Database** > **Replication**.
2. Ensure the `passions` and `engagement_logs` tables are listed under **Source** tables if you want real-time updates (this is usually enabled by default or configured via table creation, but good to verify).

---

> [!NOTE]
> The SQL script handles the `profiles` table automatically when a new user signs up via the built-in trigger.
