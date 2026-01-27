# Implementation Prompts

Use these prompts sequentially to build the application. Copy and paste them one by one to your AI coding assistant.

---

## 0. Project Initialization & Setup
```text
I am starting the full-stack implementation of the Passion Preservation System.
Please initialize the project dependencies.

1. Install `supabase-js` and `@supabase/supabase-js`.
2. Install `openai` for AI integration.
3. Create a `.env.example` file with:
   - VITE_SUPABASE_URL
   - VITE_SUPABASE_ANON_KEY
4. Create `src/lib/supabase.ts` to initialize the Supabase client.
5. Create `src/types/database.types.ts` manually or via type generation if possible, defining interfaces for Profiles, Passions, EngagementLogs, and MicroSchedules based on the SQL schema.
```

---

## 1. Authentication Implementation
```text
Now let's implement Authentication.

1. Create `src/contexts/AuthContext.tsx` providing User and Session state using Supabase `onAuthStateChange`.
2. Wrap `App.tsx` with `AuthProvider`.
3. Modify `LoginPage.tsx`:
   - Replace local state login with `supabase.auth.signInWithPassword` and `signInWithOAuth`.
   - Add error handling for login failures.
   - Redirect to Dashboard upon successful login.
4. Modify `App.tsx` to conditionally render `Dashboard` or `LoginPage` based on the AuthContext user state.
```

---

## 2. Dashboard Data Integration (Read)
```text
Let's connect the Dashboard to the database.

1. Create `src/lib/database.ts` with helper functions:
   - `fetchPassions(userId)`
   - `fetchEngagementLogs(userId)`
2. In `Dashboard.tsx`:
   - Remove the mock `passions` state.
   - Use `useEffect` to fetch data from Supabase on load.
   - Transform the raw DB data into the format required for the `passions` state (calculate health, trend, and lastEngaged from logs).
   - Add a loading state (spinner) while fetching.
```

---

## 3. Passion Management (Create/Delete)
```text
Now implement adding and removing passions.

1. In `PassionMonitorModule.tsx`:
   - Update `onAddPassion` prop to be async.
   - Implement Supabase `insert` into `passions` table.
2. In `DynamicPassionGrid.tsx` and `PassionMonitorModule.tsx`:
   - Update `onRemovePassion` to delete from Supabase `passions` table.
3. Ensure the UI updates optimistically or re-fetches after these operations.
```

---

## 4. Engagement Logging
```text
Implement the core feature: Logging Engagement.

1. In `Dashboard.tsx`, update `handleLogEngagement`:
   - Instead of local state update, insert a new record into `engagement_logs`.
   - Calculate the new health score logic (optionally can be done via database trigger, but client-side logic + update is fine for now).
   - Update the `passions` table with the new `health`, `last_engaged_at`, and `trend` values.
2. Ensure the chart data refreshes to show the new log.
```

---

## 5. AI Micro-Schedule (Serverless)
```text
Let's build the AI Micro-Schedule feature.

1. Create a serverless function strategy. Since we are using Vite, we can create a file `src/lib/ai.ts` that calls OpenAI directly (WARNING: This exposes keys in client if not careful) OR set up a Vercel Function.
   - *Better Approach*: Create `api/generate-schedule.ts` designed for Vercel Serverless Functions.
2. The function should:
   - Accept a list of user passions.
   - Use OpenAI GPT-4 to generate a JSON schedule with "Passion Spark" blocks.
3. In `AIMicroSchedule.tsx`:
   - Call this API endpoint when hitting "Regenerate".
   - Save the result to the `micro_schedules` Supabase table.
   - Display the latest schedule from the DB.
```

---

## 6. Identity Drift & Insights
```text
Implement the Content Analytics.

1. In `IdentityDriftAnalysis.tsx`:
   - Fetch last 7 days of `engagement_logs`.
   - Compare actual engagement time vs ideal frequency.
   - Calculate the "Drift Gap".
2. Create `src/lib/insights.ts` (or API route) to generate text insights using OpenAI based on this gap data.
3. Update the UI to show real calculated values instead of mock data.
```

---

## 7. Final Polish & Realtime
```text
Final touches.

1. Create `src/hooks/useRealtime.ts` to subscribe to changes on the `passions` table so multiple tabs stay in sync.
2. Add comprehensive error toasts (using `sonner` or similar if installed) for all async actions.
3. Verify `vercel.json` is configured for deployment.
```
