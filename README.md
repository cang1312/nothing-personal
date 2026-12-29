# Portfolio

React + Vite + GSAP.

```bash
npm install
npm run dev
```

## Struktur

```
src/
├─ main.jsx, App.jsx   entry point dan susunan halaman
├─ lib/gsap.js         registrasi plugin GSAP
├─ animations/         preset animasi bersama
├─ components/
│  ├─ layout/          Navbar, footer
│  ├─ motion/          pembungkus animasi (Reveal, Magnetic)
│  └─ ui/              komponen UI (button, card)
├─ sections/           satu folder per bagian halaman
├─ hooks/              custom hooks
├─ data/               konten (profil, project, skill)
├─ styles/             CSS global
└─ assets/             gambar, font, ikon
```
