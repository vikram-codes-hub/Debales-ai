# Debales AI — Multi-tenant AI Assistant

🔗 **Live Demo:** https://debales-ai-app.vercel.app
📁 **GitHub:** https://github.com/vikram-codes-hub/Debales-ai

---

## 1. Architecture

```
Request
  → Route Handler     (thin: parse + Zod validate)
  → Access Layer      (pure rules: canView, canAdmin)
  → Service Layer     (business logic + DB queries)
  → AI Layer          (Gemini primary → Grok fallback)
  → Response

Client
  → TanStack Query Hook
  → fetch() to Route Handler
  → UI Component
```

## 2. Multi-tenant Model

```
Project (tenant boundary, identified by slug)
  └── ProductInstance (links product type to project, stores integration toggles)
       └── Conversation (scoped to project + product instance + user)
            └── Message (belongs to conversation, stores AI steps)

User
  └── projectIds[] (which projects they can access)
  └── role (admin | member — enforced server-side on every request)

DashboardConfig
  └── projectId (one config document per project)
  └── sections[] → widgets[] (drives admin UI layout from MongoDB)
```

---

## 3. Tech Stack

| Layer | Technology |
|---|---|
| Framework | Next.js 15 (App Router) |
| Language | TypeScript |
| Styling | Tailwind CSS |
| Database | MongoDB + Mongoose |
| Validation | Zod |
| Server state | TanStack Query v5 |
| AI Primary | Google Gemini 2.0 Flash |
| AI Fallback | Grok 3 Mini (xAI) |
| Auth | Cookie stub (demo) |
| Deployment | Vercel |

---

## 4. Environment Variables

Create a `.env.local` file in the root:

```bash
MONGODB_URI=mongodb+srv://<user>:<password>@cluster.mongodb.net/debales-ai
GEMINI_API_KEY=your_gemini_api_key
XAI_API_KEY=your_grok_api_key
NEXT_PUBLIC_APP_URL=https://debales-ai-app.vercel.app
```

| Variable | Where to get it |
|---|---|
| `MONGODB_URI` | MongoDB Atlas → Cluster → Connect → Drivers |
| `GEMINI_API_KEY` | https://aistudio.google.com/app/apikey |
| `XAI_API_KEY` | https://console.x.ai |
| `NEXT_PUBLIC_APP_URL` | Your Vercel URL |

---

## 5. Local Setup & Run

```bash
# 1. Clone the repo
git clone https://github.com/vikram-codes-hub/Debales-ai.git
cd Debales-ai

# 2. Install dependencies
npm install

# 3. Add environment variables
# Create .env.local and fill in values from above

# 4. Seed the database
npm run seed

# 5. Start dev server
npm run dev

# 6. Open browser
http://localhost:3000
```

---

## 6. Seed Script

```bash
npm run seed
```

Creates the following in MongoDB:

| Collection | Data |
|---|---|
| `users` | Alice Admin (alice@debales.ai), Bob Member (bob@debales.ai) |
| `projects` | acme-store, beta-corp |
| `productinstances` | One per project with integration toggles |
| `conversations` | 2 sample conversations |
| `messages` | Sample user + assistant messages with steps |
| `dashboardconfigs` | **Config document that drives admin dashboard UI** |

---

## 7. Config-driven Admin Dashboard

### Which collection drives it:
```
Collection : dashboardconfigs
Key field  : sections[].widgets[]
```

### How to change the dashboard without any code change:

1. Open **MongoDB Atlas** → Browse Collections → `debales-ai` → `dashboardconfigs`
2. Find the document where `projectId` matches `acme-store`
3. Edit the `sections` array — add, remove, or reorder widgets
4. Click **Update**
5. Refresh the admin dashboard at `/acme-store/admin` — UI changes instantly

### Example document structure:
```json
{
  "projectId": "<ObjectId of acme-store>",
  "sections": [
    {
      "id": "overview",
      "title": "Overview",
      "widgets": [
        { "type": "stats-card", "label": "Total Conversations", "order": 1 },
        { "type": "stats-card", "label": "Total Messages", "order": 2 },
        { "type": "stats-card", "label": "Active Users", "order": 3 }
      ]
    },
    {
      "id": "integrations",
      "title": "Integration Settings",
      "widgets": [
        { "type": "integration-toggle", "label": "Shopify Integration", "order": 1 },
        { "type": "integration-toggle", "label": "CRM Integration", "order": 2 }
      ]
    },
    {
      "id": "activity",
      "title": "Recent Activity",
      "widgets": [
        { "type": "conversation-table", "label": "Recent Conversations", "order": 1 },
        { "type": "activity-feed", "label": "Activity Feed", "order": 2 }
      ]
    }
  ]
}
```

### Available widget types:

| type | What renders |
|---|---|
| `stats-card` | Stat number with label and icon |
| `integration-toggle` | Live ON/OFF toggle for Shopify or CRM |
| `conversation-table` | Table of recent conversations |
| `activity-feed` | Timeline of recent activity |

---

## 8. Demo Users

| Name | Email | Role | Projects |
|---|---|---|---|
| Alice Admin | alice@debales.ai | admin | acme-store, beta-corp |
| Bob Member | bob@debales.ai | member | acme-store only |

No password required — click to login on the login page.

---

## 9. Authorization Rules (Server-enforced)

| Rule | Where enforced |
|---|---|
| Must be logged in | `app/(app)/layout.tsx` |
| Must have project access | `app/(app)/[projectSlug]/layout.tsx` |
| Must be admin for dashboard | `app/(app)/[projectSlug]/admin/page.tsx` |
| API routes check session | Every `route.ts` via `getSession()` |
| Pure access rule functions | `lib/access/project.access.ts` + `lib/access/conversation.access.ts` |
| Members see only own conversations | `conversation.service.ts` filters by userId |

---

## 10. AI Flow

```
User sends message
      ↓
Gemini 2.0 Flash (primary)
      ↓ if 429 rate limit → retry after 5s
      ↓ if still failing →
Grok 3 Mini (fallback)
      ↓ if both fail →
Friendly error message shown to user
```

Integration context is injected into the AI system prompt based on which integrations are toggled ON per project in MongoDB.

---

## 11. What is Mocked vs Real

| Thing | Status | Details |
|---|---|---|
| Authentication | Mocked | Seed users, cookie session stub |
| Shopify data | Mocked | Fake orders in `lib/services/integration.service.ts` |
| CRM data | Mocked | Fake contacts in `lib/services/integration.service.ts` |
| Gemini AI | **Real** | Google Gemini 2.0 Flash API |
| Grok AI | **Real** | xAI Grok 3 Mini API (fallback) |
| Dashboard config | **Real** | Live MongoDB document |
| Integration toggles | **Real** | Stored + read from MongoDB |

---

## 12. Config-driven Behavior Location

> **Config-driven components are used ONLY on the project admin dashboard.**
> The chat UI and main product shell use standard Next.js components and routing.

The `dashboardconfigs` MongoDB collection is the single source of truth for the admin dashboard layout. No code changes are needed to modify the dashboard structure.

---

## 13. Key Folders

```
app/              → Pages + API routes (Next.js App Router)
app/api/          → Thin route handlers with Zod validation
lib/access/       → Pure authorization rule functions (no DB calls)
lib/services/     → Business logic + DB access layer
lib/hooks/        → TanStack Query client hooks
lib/validators/   → Zod schemas
lib/db/models/    → Mongoose models
components/chat/  → Chat UI components
components/admin/ → Config-driven admin dashboard + widgets
scripts/seed.ts   → Database seed script
```

---

## 14. Layered API Example (Send Message)

```
POST /api/conversations/[id]/messages
  → route.ts          : parse body, Zod validate, call service
  → message.service.ts: call access check, fetch integration context
  → project.access.ts : canSendMessage() pure rule
  → integration.service.ts: get mock Shopify/CRM data
  → gemini.ts         : call Gemini → fallback Grok
  → Message.create()  : save to MongoDB
  → return response

Client:
  → useSendMessage() hook (TanStack mutation)
  → MessageInput component calls hook
  → MessageList re-renders on success
```