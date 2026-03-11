# Naveen Kammampati — Portfolio v2

A unique, editorial-style developer portfolio built with **Vite + React.js**.

## 🚀 Quick Start

```bash
npm install
npm run dev       # Start dev server at http://localhost:5173
npm run build     # Production build → /dist
npm run preview   # Preview production build
```

## 📁 Project Structure

```
src/
├── components/          # Shared UI components
│   ├── Navbar.jsx / .module.css
│   └── Footer.jsx / .module.css
├── sections/            # One component per page section
│   ├── Hero.jsx / .module.css
│   ├── About.jsx / .module.css
│   ├── Experience.jsx / .module.css
│   ├── Skills.jsx / .module.css
│   ├── Projects.jsx / .module.css
│   └── Contact.jsx / .module.css
├── data/
│   └── portfolio.js     # ← All content lives here
├── hooks/
│   └── useInView.js     # Scroll animation hook
├── styles/
│   ├── tokens.css       # Design tokens (colors, fonts, spacing)
│   └── global.css       # Reset, utilities, animations
├── App.jsx
└── main.jsx
```

## ✏️ How to Customize

**All content is in `src/data/portfolio.js`:**
- `personal`   — name, email, phone, LinkedIn, GitHub, summary
- `experience`  — work history with bullet points
- `education`   — degrees and institutions
- `skills`      — categories (backend, frontend, database) with proficiency %
- `projects`    — project details, stack, highlights, your role

**Design system is in `src/styles/tokens.css`:**
- `--clr-accent` — change the terracotta/orange accent color
- `--clr-navy`   — change the primary dark color
- `--clr-bg`     — change the background cream

## 🎨 Design Choices

| Element        | Choice                        | Why                              |
|----------------|-------------------------------|----------------------------------|
| Theme          | Warm cream + navy + terracotta | Warm, editorial, memorable       |
| Display font   | Playfair Display (serif)       | Authoritative, distinctive       |
| Body font      | Plus Jakarta Sans              | Clean, modern readability        |
| Code font      | JetBrains Mono                 | Developer-appropriate            |
| Animations     | CSS + IntersectionObserver     | No heavy dependencies            |
| Styling        | CSS Modules                    | Scoped, maintainable, modular    |

## 📦 Dependencies

Zero runtime dependencies beyond `react` and `react-dom`.
Everything else is vanilla CSS + browser APIs.
