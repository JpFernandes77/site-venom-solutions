# Venom Solutions — Landing Page

Marketing site for **Venom Solutions**, my AI consultancy. We build WhatsApp AI agents, CRM integrations and custom software for small and medium-sized businesses in Brazil.

> 🇧🇷 *Landing page da Venom Solutions: sistemas com IA, Smart Pages e software sob medida para micro e pequenas empresas.*

![React](https://img.shields.io/badge/React-19-61DAFB?logo=react&logoColor=black)
![Vite](https://img.shields.io/badge/Vite-8-646CFF?logo=vite&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-4-06B6D4?logo=tailwindcss&logoColor=white)
![Framer Motion](https://img.shields.io/badge/Framer_Motion-animations-0055FF?logo=framer&logoColor=white)

## Highlights

- Single-page React app with a section-based component architecture (`Hero`, `Pain`, `Services`, `Method`, `Benefits`, `Audience`, `FinalCTA`).
- Reusable UI primitives (`GlowCard`, `ShimmerButton`, `Reveal`, `SectionHeader`) and Framer Motion scroll animations.
- Calls to action go straight to a WhatsApp conversation, so leads reach the sales flow in one click.
- Accessibility basics: labelled icon links, focus-visible states, and `rel="noopener noreferrer"` on external links.

## Getting started

```bash
npm install
npm run dev       # http://localhost:5173
npm run build     # production build in dist/
```

## Project structure

```
src/
├── components/
│   ├── sections/   # Page sections
│   └── ui/         # Reusable UI components
├── lib/constants.js  # CTA link and social profiles
├── App.jsx
└── main.jsx
```
