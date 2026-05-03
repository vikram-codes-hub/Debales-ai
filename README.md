# Debales AI

A modern, multi-tenant AI Sales Assistant platform built with Next.js, MongoDB, and Tailwind CSS. It features a config-driven admin dashboard and an intelligent chat interface powered by Gemini 2.0 (with an instant fallback to Groq).

## 🚀 Features

- **Multi-tenant Architecture:** Isolate data and configurations per project (e.g., `acme-store`, `beta-corp`).
- **Smart AI Chat:** Integrated with Gemini 2.0 Flash for lightning-fast responses, with an automatic instant fallback to Groq (Llama 3.3 70B) to handle rate limits seamlessly.
- **Config-Driven Dashboard:** The Admin Dashboard layout and widgets are driven entirely by MongoDB collections. No redeploys are needed to change what appears on the dashboard.
- **Premium UI/UX:** Built with Tailwind CSS and Framer Motion, featuring a dark glassmorphism aesthetic, animated gradients, smooth transitions, and staggered animations.
- **Role-Based Access Control:** Differentiate between `admin` users (who can access the dashboard and settings) and `member` users (who can only access the chat interface).

## 🛠️ Tech Stack

- **Framework:** [Next.js 16](https://nextjs.org/) (App Router) & React 19
- **Styling:** [Tailwind CSS v4](https://tailwindcss.com/)
- **Animations:** [Framer Motion](https://www.framer.com/motion/)
- **Database:** [MongoDB](https://www.mongodb.com/) & [Mongoose](https://mongoosejs.com/)
- **AI Models:** [@google/generative-ai](https://www.npmjs.com/package/@google/generative-ai) & [OpenAI SDK (for Groq)](https://www.npmjs.com/package/openai)
- **Data Fetching:** [TanStack React Query](https://tanstack.com/query/latest)

## 📦 Getting Started

### 1. Clone the repository and install dependencies

```bash
npm install
# Ensure you also have framer-motion and openai installed:
npm install framer-motion openai
```

### 2. Set up environment variables

Create a `.env.local` file in the root directory and add your keys:

```env
MONGODB_URI=mongodb+srv://<username>:<password>@<cluster>.mongodb.net/debales-ai
GEMINI_API_KEY=your_gemini_api_key_here
GROQ_API_KEY=your_groq_api_key_here
NEXT_PUBLIC_APP_URL=http://localhost:3000
```
- *Get a free Gemini API key from [Google AI Studio](https://aistudio.google.com/).*
- *Get a free Groq API key from [Groq Console](https://console.groq.com/).*

### 3. Seed the Database

Populate your database with initial users, projects, and dashboard configurations.

```bash
npm run seed
```

This will create:
- **Projects:** `acme-store`, `beta-corp`
- **Users:** `alice@debales.ai` (Admin), `bob@debales.ai` (Member)
- **Dashboard Configurations**

### 4. Run the Development Server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser. The app will redirect you to the login stub.

## 🧑‍💻 Usage

1. **Login:** Use the Demo Login page. Select **Alice Admin** to explore both the Chat and Admin Dashboard, or **Bob Member** to see the restricted member view.
2. **Chat:** Create new conversations and ask the AI about sales pipelines, orders, or integrations.
3. **Admin Dashboard:** Navigate to `/{projectSlug}/admin` to view config-driven widgets like Stats Cards, Integration Toggles, and Activity Feeds.

## 📁 Project Structure

- `app/`: Next.js App Router routes (`(app)`, `(auth)`, `api`).
- `components/`: Reusable React components (`admin`, `chat`, `ui`).
- `lib/`: Core utilities, database models, services, and custom hooks.
- `scripts/`: Utility scripts like `seed.ts` for database population.
- `types/`: TypeScript interface definitions.
