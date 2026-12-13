# Ian Chris Portfolio

A personal portfolio website with a **Frutiger Aero** look (glossy glass, sky, bubbles and green hills), built for the ADV101 final project.

**Live site:** _add your Vercel link here_ (example: `https://portfolio-xxxx.vercel.app`)

## Screenshots

| Home | About |
| --- | --- |
| ![Home page](screenshots/home.png) | ![About page](screenshots/about.png) |

| Projects | Skills |
| --- | --- |
| ![Projects page](screenshots/projects.png) | ![Skills page](screenshots/skills.png) |

| Contact | Dark mode |
| --- | --- |
| ![Contact page](screenshots/contact.png) | ![Dark mode](screenshots/dark-mode.png) |

## Features

- **5 pages** using the Next.js App Router: Home, About, Projects, Skills, Contact
- **Home:** hero with name, role, tagline, photo and call-to-action buttons
- **About:** biography, education, career goals and a Spotify playlist
- **Projects:** reusable project cards with tech stack and a GitHub / live link
- **Project filter:** filter the cards by category (All, Hardware, Course, Web)
- **Skills:** skills rendered from an array with `map()` and unique keys, plus a viewable / downloadable resume and my Cisco certificate
- **Contact form:** controlled inputs, validation for empty fields and email format, and success / error messages
- **Dark / light theme toggle** that is remembered between visits
- **Responsive design** for phone, tablet and desktop (Tailwind `sm`, `md`, `lg` breakpoints) with a **mobile hamburger menu**
- **Shared navbar and footer** in the root layout, with an active-link highlight
- Accessibility and SEO: alt text, labelled form fields, keyboard-friendly buttons, page titles and meta descriptions

## Tech Stack

- [Next.js](https://nextjs.org/) (App Router, JavaScript, no TypeScript)
- [React](https://react.dev/) (hooks: `useState`, `useEffect`, `useContext`, `useCallback`, `useMemo`, `useRef`)
- [Tailwind CSS](https://tailwindcss.com/) v4 (utility classes only)
- Node.js and npm, VS Code, Git and GitHub, hosted on Vercel

## Folder Structure

```
aero-portfolio/
├── app/
│   ├── layout.js            Root layout (navbar, footer, theme provider)
│   ├── page.js              Home
│   ├── about/page.js
│   ├── projects/page.js
│   ├── skills/page.js
│   ├── contact/page.js
│   └── globals.css          Theme colors and animation keyframes
├── components/              Reusable components (PascalCase, one per file)
├── context/ThemeContext.js  Light / dark theme state (useContext)
├── hooks/useTheme.js        Custom hook for the theme
├── data/                    Page content: projects.js, skills.js, about.js, ...
├── public/                  Photo, certificate, resume, placeholders
├── screenshots/             Images used in this README
└── package.json
```

## Hooks Used

| Hook | Where | Why |
| --- | --- | --- |
| `useState` | `Navbar`, `ProjectFilter`, `ContactForm`, `ThemeContext` | menu open/closed, selected category, form values and errors, theme |
| `useEffect` | `ThemeContext`, `SafeImage` | read/save the theme and update `<html>`; fall back to a placeholder image |
| `useContext` | `hooks/useTheme.js` | share the theme with any component |
| `useCallback` | `ProjectFilter`, `ContactForm`, `ThemeContext` | keep handler functions stable between renders |
| `useMemo` | `ProjectFilter`, `ThemeContext` | compute the category list and filtered projects only when needed |
| `useRef` | `SafeImage` | access the `<img>` element |

## Setup and Run

You need [Node.js](https://nodejs.org/) (LTS) and npm.

```bash
npm install      # install packages (first time only)
npm run dev      # start the dev server
```

Then open <http://localhost:3000>.

```bash
npm run build    # make a production build
npm start        # run the production build
```

## Customize

- Edit your info in the `data/` folder (`site.js`, `about.js`, `projects.js`, `skills.js`).
- Add your photo as `public/profile.jpg` and your certificate as `public/cisco-certificate.png`.
- Replace `public/resume.pdf` with your own resume.

## Deploy

1. Push the project to GitHub (`node_modules` is ignored by `.gitignore`).
2. Import the repository on [Vercel](https://vercel.com/) and click **Deploy**.

## Author

Ian Chris Andre A. Miña · Bunawan, Davao City · [GitHub](https://github.com/Serpentine-dev)
