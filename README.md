# HireDesk – Candidate Management Dashboard

A modern, production-ready **Candidate Management Dashboard** built for recruiters to view, search, filter, and manage applicants — complete with authentication, dark mode, animations, and responsive design.

![Next.js](https://img.shields.io/badge/Next.js-15-black?style=flat-square&logo=next.js)
![TypeScript](https://img.shields.io/badge/TypeScript-5-blue?style=flat-square&logo=typescript)
![Tailwind CSS](https://img.shields.io/badge/TailwindCSS-4-38bdf8?style=flat-square&logo=tailwindcss)
![License](https://img.shields.io/badge/License-MIT-green?style=flat-square)

---

## ✨ Features

### Core
- 📊 **Dashboard Overview** — Stats cards, pipeline breakdown, recent applicants
- 👥 **Applicant Listing** — Responsive table (desktop) & card grid (mobile)
- 🔍 **Search & Filter** — Real-time debounced search, status/skill filters, sort
- 📄 **Applicant Details** — Complete profile with timeline, skills, and resume
- ➕ **Add Applicant** — Fully validated form with React Hook Form & Zod
- 📑 **Pagination** — Client-side pagination with page size selector

### Bonus Features
- 🔐 **Authentication** — Dummy login system with protected routes
- 🌙 **Dark/Light Mode** — Persisted theme with smooth transitions
- 🎬 **Animations** — Page transitions, hover effects, staggered loading (Framer Motion)
- 📱 **Responsive** — Mobile-first design optimized for all screen sizes
- ⚙️ **Settings** — Theme picker, notification toggles, profile display
- 🍞 **Toast Notifications** — Success/error feedback via Sonner
- 💀 **Skeleton Loading** — Graceful loading states
- 🚫 **Empty & Error States** — Meaningful feedback when data is missing

---

## 🛠️ Tech Stack

| Technology | Purpose |
|---|---|
| **Next.js 15** (App Router) | React framework |
| **TypeScript** | Type safety |
| **Tailwind CSS 4** | Utility-first styling |
| **shadcn/ui** | Component library |
| **React Hook Form** | Form management |
| **Zod** | Schema validation |
| **Framer Motion** | Animations |
| **Zustand** | State management |
| **TanStack Query** | Data fetching & caching |
| **Axios** | HTTP client |
| **Lucide React** | Icons |
| **Sonner** | Toast notifications |
| **next-themes** | Dark mode |
| **date-fns** | Date formatting |

---

## 📁 Folder Structure

```
src/
├── app/                        # Next.js App Router pages
│   ├── layout.tsx              # Root layout (providers, fonts, toaster)
│   ├── page.tsx                # Root redirect
│   ├── globals.css             # Global styles & theme variables
│   ├── login/
│   │   └── page.tsx            # Login page
│   └── dashboard/
│       ├── layout.tsx          # Dashboard layout (auth guard + shell)
│       ├── page.tsx            # Dashboard overview
│       ├── applicants/
│       │   ├── page.tsx        # Applicant listing
│       │   ├── new/
│       │   │   └── page.tsx    # Add applicant form
│       │   └── [id]/
│       │       └── page.tsx    # Applicant detail view
│       └── settings/
│           └── page.tsx        # Settings page
├── components/
│   ├── providers.tsx           # React Query, Theme, Tooltip providers
│   ├── auth-guard.tsx          # Route protection component
│   ├── layout/
│   │   ├── sidebar.tsx         # Collapsible sidebar navigation
│   │   ├── top-nav.tsx         # Top navigation bar
│   │   ├── dashboard-layout.tsx# Dashboard shell
│   │   └── page-transition.tsx # Framer Motion page wrapper
│   ├── features/
│   │   ├── applicant-card.tsx  # Mobile applicant card
│   │   ├── applicant-table.tsx # Desktop applicant table
│   │   ├── search-filter-bar.tsx# Search & filter controls
│   │   ├── stats-card.tsx      # Dashboard stats card
│   │   ├── status-badge.tsx    # Colored status badge
│   │   ├── pagination-controls.tsx # Pagination UI
│   │   ├── skeletons.tsx       # Loading skeletons
│   │   └── empty-state.tsx     # Empty & error states
│   └── ui/                     # shadcn/ui components
├── hooks/
│   ├── use-debounce.ts         # Debounce hook
│   └── use-filtered-applicants.ts # Filter/search/paginate hook
├── lib/
│   ├── utils.ts                # cn() utility
│   └── validations.ts         # Zod schemas
├── services/
│   └── api.ts                  # Axios API client & transformers
├── store/
│   ├── auth-store.ts           # Auth Zustand store
│   └── applicant-store.ts      # Applicant Zustand store
├── types/
│   └── index.ts                # TypeScript type definitions
└── utils/
    └── index.ts                # Helper functions
```

---

## 🚀 Getting Started

### Prerequisites
- **Node.js** 18+ (LTS recommended)
- **npm** 9+

### Installation

```bash
# Clone the repository
git clone <repository-url>
cd candidate-management-dashboard

# Install dependencies
npm install

# Start the development server
npm run dev
```

The app will be available at **http://localhost:3000**

### Login Credentials
| Field    | Value              |
|----------|--------------------|
| Email    | admin@upteky.com   |
| Password | admin123           |

---

## 🌐 API Integration

This project uses the **[DummyJSON API](https://dummyjson.com)** to fetch user data which is transformed into the applicant format.

**Endpoints used:**
- `GET /users` — Fetch all users (transformed to applicants)
- `GET /users/:id` — Fetch single user
- `GET /users/search?q=query` — Search users

The API data is enriched with randomly generated skills, statuses, and dates to simulate a real recruitment pipeline.

---

## 🎨 Customization

### Theme
Edit the CSS variables in `src/app/globals.css`:
- `:root` block for **light mode** colors
- `.dark` block for **dark mode** colors

### Colors
The palette uses an **Indigo/Slate** scheme. Key variables:
- `--primary` — Main brand color
- `--background` — Page background
- `--card` — Card surfaces
- `--muted` — Subdued elements

### Components
All shadcn/ui components are in `src/components/ui/` and can be customized individually.

---

## 📦 Deployment (Vercel)

This project is **Vercel-ready** out of the box.

### Deploy via CLI
```bash
# Install Vercel CLI
npm i -g vercel

# Deploy
vercel
```

### Deploy via GitHub
1. Push your code to GitHub
2. Go to [vercel.com](https://vercel.com)
3. Import your repository
4. Vercel auto-detects Next.js and deploys

### Build Command
```bash
npm run build
```

### Environment Variables
No environment variables are required. The app uses the public DummyJSON API.

---

## 🧪 Scripts

| Command | Description |
|---|---|
| `npm run dev` | Start development server |
| `npm run build` | Create production build |
| `npm start` | Start production server |
| `npm run lint` | Run ESLint |

---

## 📋 Project Requirements Checklist

- [x] Next.js 15 (App Router) + TypeScript
- [x] Tailwind CSS + shadcn/ui
- [x] React Hook Form + Zod validation
- [x] Framer Motion animations
- [x] Zustand state management
- [x] Lucide React icons
- [x] TanStack Query + Axios
- [x] Authentication (dummy login)
- [x] Dashboard with stats
- [x] Applicant listing (table + cards)
- [x] Search & filter with debouncing
- [x] Applicant detail view with timeline
- [x] Add applicant form with validation
- [x] API integration (DummyJSON)
- [x] Pagination
- [x] Dark/light mode
- [x] Responsive design
- [x] Toast notifications
- [x] Loading skeletons
- [x] Empty & error states
- [x] Collapsible sidebar

---

## 📄 License

MIT License © 2026

---

Built with ❤️ for the **Upteky Internship Assignment**
