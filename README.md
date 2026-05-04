# Quran Web App – Frontend

Next.js 15 · TypeScript · Tailwind CSS v4 · Redux Toolkit · RTK Query

## Stack

| Layer      | Tech                              |
|------------|-----------------------------------|
| Framework  | Next.js 15 (App Router, SSG)      |
| Language   | TypeScript                        |
| Styling    | Tailwind CSS v4 + CSS variables   |
| State      | Redux Toolkit + RTK Query         |
| Fonts      | Amiri, Scheherazade New, Lateef, Noto Naskh Arabic |

---

## Quick Start

```bash
cp .env.example .env.local
# Set NEXT_PUBLIC_API_URL to your backend URL

npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000)

---

## Features

- **Left icon sidebar** – navigation between views
- **Surah sidebar** – scrollable list of all 114 surahs with Arabic name, English name, surah number; filterable
- **Surah Reader** – Arabic text (right-aligned, selectable font) + English translation per ayah, Bismillah header
- **Audio playback** – per-ayah play/pause via EveryAyah CDN (Mishary Al-Afasy)
- **Search** – full-text search across Arabic + English with match highlighting and pagination
- **Font Settings Panel** – 4 Arabic font choices, Arabic font size slider (20–60px), translation size slider (12–24px), persisted to localStorage
- **Dark theme** – deep dark palette with warm gold accent
- **Responsive** – icon sidebar moves to bottom nav on mobile, surah sidebar becomes a drawer

---

## Project Structure

```
src/
├── app/
│   ├── Components/           # Feature components
│   │   ├── IconSidebar.tsx   # Left icon nav
│   │   ├── SurahSidebar.tsx  # 114 surah list
│   │   ├── SurahReader.tsx   # Full surah reader
│   │   ├── AyahCard.tsx      # Single verse card
│   │   ├── SearchView.tsx    # Search UI
│   │   ├── SettingsPanel.tsx # Font settings drawer
│   │   ├── MainHeader.tsx    # Top search bar
│   │   └── MobileOverlay.tsx # Mobile backdrop
│   ├── redux/
│   │   ├── api/quranApi.ts   # RTK Query endpoints
│   │   ├── slices/fontSlice.ts
│   │   ├── slices/uiSlice.ts
│   │   └── store.ts
│   ├── globals.css           # Design tokens + component styles
│   ├── layout.tsx
│   └── page.tsx              # App shell
├── hooks/
│   ├── useAppRedux.ts        # Typed dispatch/selector
│   └── useAudioPlayer.ts     # Audio playback logic
├── lib/
│   ├── types.ts              # Shared TypeScript types
│   └── utils.ts              # cn(), font class map, constants
└── providers/
    └── Providers.tsx         # Redux + font hydration
```

## Environment Variables

| Variable                | Description                          | Default                          |
|-------------------------|--------------------------------------|----------------------------------|
| `NEXT_PUBLIC_API_URL`   | Backend base URL                     | `http://localhost:5000/api/v1`   |

## Deploy

1. Set `NEXT_PUBLIC_API_URL` to your deployed backend URL.
2. `npm run build` – outputs to `out/` (static files ready for Vercel/Netlify).
3. Deploy `out/` directory.
# quran-frontend
