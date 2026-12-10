# Whisker v2 — Editorial Cat Magazine & Breed Encyclopedia

A warm editorial web app for cat lovers built with React, TypeScript, and Vite.

## What's New in v2
- **15 Breed-Accurate Portraits**: Every single cat breed now displays its own verified Wikimedia Commons breed photograph with automatic fallback handling (`CatImage.tsx`) and full Creative Commons photo credits.
- **Visual Trait Scores & Enhanced Compare**: 1–5 trait meters (Affection, Playfulness, Vocality, Shedding, Kid-Friendly), curated comparison presets, diff highlighting, and a sticky bottom Compare Tray on `/breeds`.
- **Interactive 6-Step Breed Finder**: Weighted percentage match scoring with personalised "why this breed fits" explanations.
- **Care Checklists & Reading Progress**: Persistent step-by-step care checklists on `/care` and a live scroll reading-progress bar on `/journal`.
- **Photo-Driven Arcade**: *Guess the Breed* now uses real breed portraits; high scores and unlocked badges persist automatically.
- **Community Uploads & Optional Cloud Sync**: Upload local cat photos (client-side resized), filter/sort posts, and optionally connect Supabase via zero-dependency REST (`src/lib/supabaseRest.ts`).
- **Command Search (`Cmd/Ctrl + K`)** and toast notifications.

## Quick Start
```bash
npm install
npm run dev
```

## Build for Production
```bash
npm run build
```

## Optional Supabase Cloud Sync
1. Copy `.env.example` to `.env` and fill in `VITE_SUPABASE_URL` and `VITE_SUPABASE_ANON_KEY`.
2. Run `supabase-schema.sql` in your Supabase SQL Editor.
3. Without env vars, Whisker works 100% locally via `localStorage`.
