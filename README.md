# Gamot Ko — Offline-First Philippine Medicine Dictionary

Built by **Kurt & Vince** for the **E-Konsulta Christmas Hackathon 2026**.

## The Problem
Ever needed to check what a medicine is for, whether it needs a prescription, or if there's a cheaper generic option — with **no Wi-Fi or mobile data**? In the Philippines, brownouts, weak pharmacy signal, medical jargon, and unclear branded vs. generic pricing make it hard for everyday families to access reliable medicine info when they need it most.

## Our Solution
**Gamot Ko** is a lightweight, **100% offline-first Progressive Web App (PWA)** medicine dictionary tailored for everyday Filipinos:

- **Works 100% Offline:** All medicine data, custom packaging illustrations, and bookmarks are cached locally via a Service Worker and `localStorage`, with a live **Offline Mode** status indicator.
- **Search by Brand, Generic Name, or Symptom:** Find medicines using Philippine brand names (*Biogesic*, *Solmux*, *Norvasc*), generic names (*Paracetamol*, *Amlodipine*), or everyday English/Taglish symptoms (*lagnat*, *ubo*, *high blood*, *pagtatae*).
- **English ↔ Taglish Toggle:** Instantly switch medicine purposes, plain-language descriptions, safety warnings, and doctor-consult reminders between English and everyday Taglish.
- **Branded vs. Generic Price Comparison (₱):** Side-by-side reference price ranges verified against actual Philippine retail pharmacies (Watsons PH, Southstar Drug, Rose Pharmacy, TGP, Generika, RiteMED) showing potential generic savings.
- **OTC vs. Rx Safety Badges:** Clear **Over-the-Counter (OTC)** vs. **Prescription Required (Rx)** badges, safety warnings, and *"Consult a Doctor"* reminders (such as booking an online teleconsultation via E-Konsulta).
- **Offline Medicine Cabinet:** Bookmark frequently checked medicines locally for one-tap offline access.

## Tech Stack
- **React 19** + **Vite** + **Tailwind CSS**
- **Lucide React** icons + custom MIT-licensed inline SVG medicine packaging illustrations
- **Service Worker + Web App Manifest** for offline PWA caching

## Running Locally
```bash
npm install
npm run dev
```

To test the production offline PWA build:
```bash
npm run build
npm run preview
```
Then open Chrome DevTools → **Network** → check **Offline** and reload or search — **Gamot Ko** continues working with zero internet connection.

## Disclaimer & Data Notice
Gamot Ko is an **educational reference prototype** using a **curated dataset** (PHP price ranges verified against actual Philippine retail pharmacy listings; zero real patient data). It is not a substitute for professional medical advice, diagnosis, or a licensed physician's prescription.

## License
Released under the [MIT License](./LICENSE).
