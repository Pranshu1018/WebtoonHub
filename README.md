# 🎭 WebtoonHub - Digital Comic Platform

A full-stack webtoon platform for reading and publishing digital comics, built with React, TypeScript, and Supabase.

[![Live Demo](https://img.shields.io/badge/demo-live-success)]()
[![License](https://img.shields.io/badge/license-MIT-blue)]()

---

## ✨ Features

### For Readers
- Immersive comic reader with auto-scroll, zoom, and gestures
- Reading progress tracking and bookmarking
- Personalized favorites library
- Trending and new releases discovery

### For Publishers
- Bulk upload with CBZ file support
- Episode management dashboard
- Analytics and engagement tracking
- Content scheduling

---

## 🛠 Tech Stack

- **Frontend:** React 18, TypeScript, Tailwind CSS, Framer Motion
- **Backend:** Supabase (PostgreSQL, Auth, Storage)
- **Build:** Vite
- **UI Components:** shadcn/ui
- **Data Fetching:** React Query

---

## 🚀 Quick Start

### Prerequisites
- Node.js 18+
- npm or yarn
- Supabase account

### Installation

```bash
# Clone repository
git clone https://github.com/Pranshu1018/WebtoonHub.git
cd webtoonhub

# Install dependencies
npm install

# Set up environment variables
cp .env.example .env
# Edit .env with your Supabase credentials

# Start development server
npm run dev
```

Open http://localhost:5173

### Build for Production

```bash
npm run build
npm run preview
```

---

## 🗄 Database Setup

1. Create a new Supabase project
2. Get your credentials from Settings → API
3. Run `COMPLETE_DATABASE_SETUP.sql` in Supabase SQL Editor
4. (Optional) Run `ADD_SAMPLE_DATA.sql` for test data

---

## 🌐 Deployment

### Vercel (Recommended)

```bash
npm i -g vercel
vercel --prod
```

**Important:** Set environment variables in Vercel dashboard:
- `VITE_SUPABASE_URL`
- `VITE_SUPABASE_ANON_KEY`

### Other Platforms
Works with Netlify, Cloudflare Pages, or any static hosting.

---

## 📖 Documentation

- **GETTING_STARTED.md** - Detailed setup guide
- **DEPLOYMENT_CHECKLIST.md** - Production deployment steps
- **FEATURES.md** - Complete feature list
- **RECRUITER_GUIDE.md** - Technical highlights for hiring managers

---

## 🔐 Environment Variables

Create `.env` file:

```env
VITE_SUPABASE_URL=your_supabase_url
VITE_SUPABASE_ANON_KEY=your_supabase_key
```

---

## 📁 Project Structure

```
webtoonhub/
├── src/
│   ├── components/      # React components
│   ├── hooks/          # Custom React hooks
│   ├── pages/          # Page components
│   ├── integrations/   # Supabase client
│   └── lib/            # Utilities
├── supabase/
│   └── migrations/     # Database migrations
├── public/             # Static assets
└── screenshots/        # App screenshots
```

---

## 🤝 Contributing

Contributions welcome! Please:

1. Fork the repository
2. Create a feature branch
3. Commit your changes
4. Push and open a PR

---

## 📝 License

MIT License - see LICENSE file

---

## 👥 Contact

- **GitHub:** [Pranshu1018](https://github.com/Pranshu1018)
- **Repository:** [WebtoonHub](https://github.com/Pranshu1018/WebtoonHub)

---

*Built with ❤️ for the webtoon community*

**Version:** 1.0.0
