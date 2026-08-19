# My Capstone Project

A modern web application built as a capstone project using React, Vite, and Tailwind CSS.

## Overview

This repository hosts the source code for a capstone web application. The goal is to design and build a responsive, maintainable frontend with clean component architecture and a fast development workflow.

> **Status:** Early setup — application scaffold and features are in progress.

## Planned Features

- [ ] Responsive UI built with React and Tailwind CSS
- [ ] Fast local development with Vite
- [ ] Modular, reusable components
- [ ] _(Add your capstone-specific features here)_

## Tech Stack

| Layer       | Technology   |
| ----------- | ------------ |
| Frontend    | React        |
| Build tool  | Vite         |
| Styling     | Tailwind CSS |

## Prerequisites

- [Node.js](https://nodejs.org/) 18 or later
- npm (included with Node.js)

## Getting Started

### Clone the repository

```bash
git clone <your-repo-url>
cd my-capstone-project
```

### Scaffold the app (first-time setup)

If the Vite project has not been created yet, run:

```bash
npm create vite@latest . -- --template react
npm install
npm install -D tailwindcss @tailwindcss/vite
```

Then configure Tailwind in `vite.config.js` and add `@import "tailwindcss";` to your CSS entry file.

### Install dependencies

```bash
npm install
```

### Run the development server

```bash
npm run dev
```

Open [http://localhost:5173](http://localhost:5173) in your browser.

### Build for production

```bash
npm run build
npm run preview
```

## Project Structure

```
my-capstone-project/
├── public/              # Static assets
├── src/
│   ├── components/      # Reusable UI components
│   ├── pages/           # Route-level views
│   ├── App.jsx          # Root application component
│   └── main.jsx         # Application entry point
├── .cursor/rules/       # Cursor project guidelines
└── README.md
```

Adjust this layout as the project grows.

## Development Guidelines

- Use **functional components** — keep modules small and focused
- Style with **Tailwind CSS** utility classes
- Follow **Conventional Commits** for git messages (`feat:`, `fix:`, `docs:`, `chore:`)

## Roadmap

- [x] Initialize repository
- [ ] Scaffold Vite + React + Tailwind
- [ ] Implement core features
- [ ] Polish UI and accessibility
- [ ] Deploy and document demo

## License

See [LICENSE](LICENSE) for details.
