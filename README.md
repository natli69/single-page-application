# React Portfolio SPA

A single-page portfolio platform built with React and Vite.

## Features

- Reusable component hierarchy for sections like `Navbar`, `Hero`, `About`, `Projects`, `Contact`, and `Footer`
- State management for project filtering and active section highlighting
- Smooth event-driven navigation and form handling
- Responsive styling and accessible layout

## Project structure

- `src/App.jsx` — main application state and section composition
- `src/components/` — reusable UI components
- `src/data/projects.js` — sample portfolio content and categories
- `src/index.css` — global styling and responsive layout

## Setup

```bash
cd /home/natli/my-project/spa
npm install
```

## Run locally

```bash
npm run dev
```

Then open the local development URL shown in the terminal.

## Build for production

```bash
npm run build
```

## Notes

- The contact form demonstrates event handling and controlled component state.
- The project filter uses memoized derived state for efficient updates.
- Navigation buttons scroll smoothly to each section and update the active highlight.
