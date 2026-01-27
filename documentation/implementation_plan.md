# Full-Stack Implementation Plan: Passion Preservation System

Transform the frontend-only Passion Preservation System into a production-ready application with Supabase backend, AI integration, and Vercel deployment.

## User Review Required

> [!IMPORTANT]
> **AI Service Selection**: This plan uses OpenAI GPT-4 for AI micro-scheduling and insights. Confirm if you prefer OpenAI or Anthropic Claude API.

> [!IMPORTANT]
> **Authentication Strategy**: Plan includes email/password + OAuth (Google/GitHub). Confirm if this matches your requirements.

> [!WARNING]
> **Cost Considerations**: 
> - Supabase: Free tier supports up to 500MB database, 2GB bandwidth
> - OpenAI API: ~$0.01-0.03 per AI generation (micro-schedule, insights)
> - Vercel: Free tier supports hobby projects with unlimited bandwidth

---

## Proposed Changes

### Phase 1: Database & Backend Setup

#### Supabase Configuration

**Database Schema** - 5 core tables with relationships:

1. **`users`** - Extended user profiles
2. **`passions`** - User's tracked passions/hobbies
3. **`engagement_logs`** - Activity tracking records
4. **`micro_schedules`** - AI-generated daily schedules
5. **`identity_drift_snapshots`** - Weekly analytics data

**SQL Schema** (see `supabase_schema.sql` artifact)

**Row Level Security (RLS)** - Policies ensuring users only access their own data

---

### Phase 2: Authentication System

#### [MODIFY] [App.tsx](file:///d:/cuz/Passion-Preservation-System/src/App.tsx)

- Replace local state with Supabase Auth
- Add session management
- Implement protected routes

#### [MODIFY] [LoginPage.tsx](file:///d:/cuz/Passion-Preservation-System/src/components/LoginPage.tsx)

- Connect email/password to Supabase Auth
- Implement OAuth providers (Google, GitHub)
- Add error handling and validation

#### [NEW] `src/lib/supabase.ts`

- Supabase client initialization
- Environment variable configuration

#### [NEW] `src/contexts/AuthContext.tsx`

- Global authentication state
- User session management
- Auth helper functions

---

### Phase 3: Data Layer Integration

#### [NEW] `src/lib/database.ts`

- CRUD operations for all tables
- Type-safe database queries
- Error handling utilities

#### [NEW] `src/types/database.types.ts`

- TypeScript interfaces matching database schema
- Generated from Supabase CLI

#### [MODIFY] [Dashboard.tsx](file:///d:/cuz/Passion-Preservation-System/src/components/Dashboard.tsx)

- Replace mock data with real-time Supabase queries
- Implement data fetching on mount
- Add loading states and error handling

#### [MODIFY] [DynamicPassionGrid.tsx](file:///d:/cuz/Passion-Preservation-System/src/components/DynamicPassionGrid.tsx)

- Connect to `passions` and `engagement_logs` tables
- Real-time updates via Supabase subscriptions
- Persist engagement logs to database

#### [MODIFY] [PassionMonitorModule.tsx](file:///d:/cuz/Passion-Preservation-System/src/components/PassionMonitorModule.tsx)

- Add/remove passions via database
- Real-time sync across components

#### [MODIFY] [IdentityDriftAnalysis.tsx](file:///d:/cuz/Passion-Preservation-System/src/components/IdentityDriftAnalysis.tsx)

- Fetch weekly analytics from `identity_drift_snapshots`
- Calculate metrics from actual engagement data

---

### Phase 4: AI Integration

#### [NEW] `src/lib/ai.ts`

- OpenAI API integration
- Prompt engineering for micro-scheduling
- AI insight generation

#### [NEW] `src/api/generate-schedule.ts`

- Serverless function (Vercel Edge Function)
- Accepts user passions + availability
- Returns AI-generated micro-schedule

#### [NEW] `src/api/generate-insights.ts`

- Analyzes engagement patterns
- Generates personalized recommendations
- Detects identity drift warnings

#### [MODIFY] [AIMicroSchedule.tsx](file:///d:/cuz/Passion-Preservation-System/src/components/AIMicroSchedule.tsx)

- Fetch schedule from database
- "Regenerate" button calls AI API
- Save generated schedules to `micro_schedules` table

#### [MODIFY] [AIInsightsModal.tsx](file:///d:/cuz/Passion-Preservation-System/src/components/AIInsightsModal.tsx)

- Display AI-generated insights
- Trigger insight generation on demand

---

### Phase 5: Real-time Features

#### [NEW] `src/hooks/useRealtimePassions.ts`

- Custom hook for real-time passion updates
- Supabase subscription management

#### [NEW] `src/hooks/useEngagementTracking.ts`

- Automatic health decay calculation
- Background job simulation (client-side)

---

### Phase 6: Deployment Configuration

#### [NEW] `vercel.json`

- Vercel deployment configuration
- Environment variable mapping
- Serverless function settings

#### [MODIFY] `package.json`

- Add Supabase dependencies
- Add OpenAI SDK
- Add deployment scripts

#### [NEW] `.env.example`

- Template for required environment variables
- Documentation for each variable

---

## Verification Plan

### Automated Tests

```bash
# Install dependencies
npm install

# Run type checking
npm run type-check

# Build production bundle
npm run build

# Test Supabase connection
npm run test:db
```

### Manual Verification

1. **Authentication Flow**
   - Sign up with email/password
   - Login with Google OAuth
   - Verify session persistence
   - Test logout functionality

2. **Passion Management**
   - Add new passion → verify in Supabase dashboard
   - Remove passion → confirm deletion
   - Edit passion details → check updates

3. **Engagement Logging**
   - Log engagement → verify in `engagement_logs` table
   - Check health score updates
   - Confirm 7-day trend chart reflects new data

4. **AI Features**
   - Generate micro-schedule → verify AI response
   - Regenerate schedule → confirm new suggestions
   - Check AI insights accuracy

5. **Real-time Sync**
   - Open app in two browser tabs
   - Add passion in tab 1 → verify appears in tab 2
   - Log engagement → confirm real-time health update

6. **Deployment**
   - Deploy to Vercel
   - Test production environment
   - Verify environment variables loaded
   - Check serverless functions working

---

## File Structure After Implementation

```
Passion-Preservation-System/
├── src/
│   ├── api/                          # Vercel serverless functions
│   │   ├── generate-schedule.ts      [NEW]
│   │   └── generate-insights.ts      [NEW]
│   ├── components/                    # UI components
│   │   ├── Dashboard.tsx             [MODIFIED]
│   │   ├── LoginPage.tsx             [MODIFIED]
│   │   ├── DynamicPassionGrid.tsx    [MODIFIED]
│   │   ├── PassionMonitorModule.tsx  [MODIFIED]
│   │   ├── IdentityDriftAnalysis.tsx [MODIFIED]
│   │   ├── AIMicroSchedule.tsx       [MODIFIED]
│   │   └── ... (other components)
│   ├── contexts/
│   │   └── AuthContext.tsx           [NEW]
│   ├── hooks/
│   │   ├── useRealtimePassions.ts    [NEW]
│   │   └── useEngagementTracking.ts  [NEW]
│   ├── lib/
│   │   ├── supabase.ts               [NEW]
│   │   ├── database.ts               [NEW]
│   │   └── ai.ts                     [NEW]
│   ├── types/
│   │   └── database.types.ts         [NEW]
│   └── App.tsx                        [MODIFIED]
├── supabase/
│   ├── migrations/
│   │   └── 001_initial_schema.sql    [NEW]
│   └── config.toml                    [NEW]
├── .env.example                       [NEW]
├── .env.local                         [NEW - gitignored]
├── vercel.json                        [NEW]
└── package.json                       [MODIFIED]
```
