<p align="center">
  <img src="src/images/hero-portrait.webp" width="260" alt="Kaveesha De Silva" />
</p>

# Kaveesha De Silva — Portfolio

Personal portfolio site showcasing my projects, skills, and contact details.

**Live:** https://kmds21.github.io/Portfolio/

## About

Single-page portfolio for an Information Technology undergraduate at the
University of Kelaniya, specialising in Software System Technology.

Sections: **Hero → About → Featured Projects → Contact → Footer**

## Tech stack

| Layer      | Tooling                                    |
| ---------- | ------------------------------------------ |
| Framework  | React 19 + TypeScript 5                    |
| Styling    | Tailwind CSS 3 + component-scoped CSS      |
| Animation  | Framer Motion (`MotionConfig reducedMotion="user"`) |
| Build      | Create React App (`react-scripts` 5)       |
| Testing    | Jest + React Testing Library               |
| Contact    | Google Apps Script endpoint               |

## Getting started

```bash
npm install
npm start        # dev server at http://localhost:3000
```

## Available scripts

| Command             | Description                              |
| ------------------- | ---------------------------------------- |
| `npm start`         | Run the development server               |
| `npm test`          | Run the test suite once                  |
| `npm run build`     | Production build into `build/`           |
| `npm run eject`     | **One-way** — eject CRA configuration    |

## Project structure

```
src/
├── App.tsx                 # Page composition + MotionConfig
├── components/
│   ├── Home.tsx            # Hero section + navbar
│   ├── About.tsx           # Bio, portrait, photo carousel
│   ├── Projects.tsx        # Featured project cards
│   ├── Contact.tsx         # Contact form + details
│   └── Footer.tsx          # Socials, section links, back-to-top
├── data/projects.ts        # Project content (edit here to add projects)
└── images/                 # WebP assets
```

## Adding a project

Append an entry to `src/data/projects.ts`:

```ts
{
  title: "My Project",
  desc: "What it does and what you contributed.",
  tech: "React, TypeScript",
  img: myImage,
  link: "https://github.com/KMDS21/my-project",
}
```

## Deployment

The build is configured for GitHub Pages at `/Portfolio/`
(`homepage` in `package.json`).

```bash
npm run build
```

Upload the contents of `build/` to the `gh-pages` branch.

## Notes

- All imagery is served as WebP; the page ships well under 1 MB.
- Animations respect the OS "reduce motion" setting.
- The contact form posts to a Google Apps Script web app.
