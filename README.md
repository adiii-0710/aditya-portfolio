# Aditya Khare — Portfolio Website

> Driven by Curiosity. Built Through Consistency.

A premium, minimal, dark-mode portfolio built with **React + Vite + Tailwind CSS + Framer Motion**.

---

## Tech Stack

| Tech | Purpose |
|------|---------|
| React 18 | UI Framework |
| Vite | Build tool & dev server |
| Tailwind CSS | Utility-first styling |
| Framer Motion | Animations & transitions |
| EmailJS | Contact form (no backend needed) |
| Vercel | Deployment |

---

## Getting Started

### 1. Install Dependencies

```bash
npm install
```

### 2. Start Dev Server

```bash
npm run dev
```

### 3. Build for Production

```bash
npm run build
```

### 4. Preview Production Build

```bash
npm run preview
```

---

## EmailJS Setup (Contact Form)

To enable the contact form:

1. Go to [emailjs.com](https://www.emailjs.com) and create a free account
2. Create a **Service** (Gmail recommended) → copy your **Service ID**
3. Create an **Email Template** with variables:
   - `{{name}}` — sender's name
   - `{{email}}` — sender's email
   - `{{message}}` — message body
4. Copy your **Template ID** and **Public Key**
5. Open `src/data/portfolio.js` and update:

```js
export const emailjsConfig = {
  serviceId: "service_xxxxxxx",    // ← your Service ID
  templateId: "template_xxxxxxx",  // ← your Template ID
  publicKey: "xxxxxxxxxxxxxxxxx",  // ← your Public Key
};
```

---

## Customization Guide

All content lives in one file: **`src/data/portfolio.js`**

| What to update | Where |
|----------------|-------|
| Name, bio, location | `personalInfo` object |
| Social links | `social` object |
| Stats | `stats` array |
| Skills + proficiency | `skills` array |
| Projects | `projects` array |
| Experience / Timeline | `experience` array |
| Achievements | `achievements` array |

### Adding a new project

In `src/data/portfolio.js`, add to the `projects` array:

```js
{
  id: "03",
  name: "Your Project Name",
  shortDesc: "One-line description",
  description: "Full description of the project...",
  tech: ["React.js", "Node.js"],
  features: ["Feature 1", "Feature 2"],
  github: "https://github.com/adiii-0710/your-repo",
  demo: "https://your-project.vercel.app",
  team: "Solo",
  timeline: "2 weeks",
  type: "Solo Project",
  challenge: "What was the hardest part?",
  learning: "What did you learn?",
},
```

---

## Deployment (Vercel)

1. Push your code to GitHub
2. Go to [vercel.com](https://vercel.com) → New Project → Import your repo
3. Framework: **Vite**
4. Build command: `npm run build`
5. Output directory: `dist`
6. Click **Deploy** ✓

---

## File Structure

```
aditya-portfolio/
├── public/
│   └── favicon.svg
├── src/
│   ├── components/
│   │   ├── LoadingScreen.jsx   # Animated intro with AK monogram
│   │   ├── CustomCursor.jsx    # Minimal custom cursor
│   │   ├── Navbar.jsx          # Fixed nav with blur + mobile menu
│   │   ├── Hero.jsx            # Full-viewport hero section
│   │   ├── About.jsx           # Bio, stats, athlete story
│   │   ├── Skills.jsx          # Technical skills with levels
│   │   ├── Projects.jsx        # Projects with filter tabs
│   │   ├── Experience.jsx      # Alternating timeline
│   │   ├── Achievements.jsx    # Milestone cards
│   │   ├── Contact.jsx         # EmailJS form + social links
│   │   └── Footer.jsx          # Brand + links + back-to-top
│   ├── data/
│   │   └── portfolio.js        # ← ALL content lives here
│   ├── App.jsx
│   ├── main.jsx
│   └── index.css
├── index.html
├── tailwind.config.js
├── vite.config.js
├── postcss.config.js
└── package.json
```

---

## Design System

| Token | Value |
|-------|-------|
| Background | `#000000` (OLED black) |
| Primary text | `#ffffff` |
| Muted text | `rgba(255,255,255,0.4)` |
| Accent blue | `#4f83ff` |
| Border | `rgba(255,255,255,0.06)` |
| Font Display | Syne (700, 800) |
| Font Body | Outfit (400, 500) |
| Font Mono | DM Mono |

---

## Credits

Designed & built by **Aditya Khare**  
Inspired by: Andrej Gajdos, Apple, Vercel, Linear, Notion

---

*"Driven by Curiosity. Built Through Consistency."*