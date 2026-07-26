# Regex — Master Regular Expressions in the Browser

An interactive, single-course app that teaches **regular expressions** to complete
beginners. Every lesson is written in plain English, examples are syntax-highlighted,
and **all code runs live in your browser** — no backend, no setup.

Regex is taught through **Clojure's regex tools** (`re-find`, `re-seq`, `re-matches`,
`clojure.string/replace`, `clojure.string/split`), which run entirely client-side via the
**[Small Clojure Interpreter (SCI)](https://github.com/babashka/sci)** loaded through the
**[Scittle](https://github.com/babashka/scittle)** runtime. A regex literal is written as
`#"..."` and compiles to a JavaScript `RegExp`, so the patterns you learn transfer directly
to JavaScript and other languages.

> This project reuses the "course engine" UI from the *Parens · Learn Clojure* project —
> same themes, editor, REPL, search, cheat sheet and progress tracking.

## ✨ Features

- **18 lessons** across 8 sections: Getting Started · Building Blocks · Quantifiers ·
  Groups & Alternation · Transforming Text · Advanced Patterns (flags, the global-flag
  deep-dive, lookahead/lookbehind, named groups) · Challenge (Regex Golf + a live
  Golf Leaderboard capstone) · Wrap Up.
- **Runnable, editable examples** in every lesson — press **Run** (or `Ctrl/Cmd + Enter`).
- **Auto-checked exercises** that accept any correct solution.
- **REPL playground** and a click-to-run **Cheat Sheet**.
- **Full-text search** (`Ctrl/Cmd + K`), two themes (Kanagawa Dark / Gruvbox Light), adjustable text size.
- **Progress tracking + resume**, saved in `localStorage`.

## 🧰 Tech Stack

React 19 (CRA + CRACO), CodeMirror 6, SCI/Scittle (from CDN), Tailwind CSS + shadcn/ui.
There is a `backend/`-style template elsewhere in the original project, but **this app is
100% client-side** — you only run the frontend.

## ✅ Prerequisites

- **Node.js 18+**
- **Yarn** (Classic v1) — `npm install -g yarn`
- Internet access at runtime (the SCI/Scittle runtime is loaded from a CDN).

## 🚀 Run locally

```bash
cd frontend
yarn install
yarn start        # opens http://localhost:3000
```

Use **Yarn**, not npm.

## 📦 Build & deploy

```bash
cd frontend
yarn build        # static site in frontend/build/
```

The output is a static SPA that uses query-string routing (`?lesson=…`), so it works on any
static host with no redirect rules. Deploy `frontend/build/` to Netlify, Vercel, Cloudflare
Pages, S3, nginx, or GitHub Pages (`yarn deploy`). `package.json` sets `"homepage": "."`.

## 🗂️ What's specific to this course

Everything under these files is the course *content*; the rest is the shared engine:

```
frontend/src/
├── course/
│   ├── regexCourse.js       # buildCourse(...) for this course
│   └── index.js             # registers the single course
└── data/
    ├── regexPart1.js        # lessons: Getting Started + Building Blocks
    ├── regexPart2.js        # lessons: Quantifiers, Groups, Transforming Text, Wrap Up
    ├── regexPart3.js        # lessons: Advanced Patterns + Regex Golf challenge
    └── regexCheatsheet.js   # the reference cheat sheet
```

## ➕ Add more courses later

Create another `buildCourse(...)` module and add it to `src/course/index.js`:

```js
export const COURSES = [regexCourse, myOtherCourse];
```

The sidebar course switcher appears automatically once there's more than one course.

## 📝 License

- **Code** — [MIT License](./LICENSE) © 2026 Jason Awuku.
- **Course content** (lessons, exercises, examples, cheat sheet) —
  [Creative Commons Attribution 4.0 International (CC BY 4.0)](./LICENSE-CONTENT.md).

You're free to use, modify and share both, with attribution for the content.

## 👍 Acknowledgements
- Built with [Emergent AI](https://app.emergent.sh) assistance, reviewed and curated by the author.
