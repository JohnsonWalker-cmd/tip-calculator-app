# Tip Calculator App

A responsive tip calculator that splits a bill between any number of people. Enter the bill, pick a tip percentage (or type a custom one), set the number of people, and the app instantly shows the tip and total each person owes.

Built as a solution to the [Frontend Mentor Tip Calculator challenge](https://www.frontendmentor.io/challenges/tip-calculator-app-ugJNGbJUX).

![Tip calculator desktop design](./design/desktop-design-completed.jpg)

## Features

- Enter a bill amount and the number of people splitting it
- Choose a preset tip (5%, 10%, 15%, 25%, 50%) or enter a custom percentage
- See the **tip per person** and **total per person** update live as you type
- Reset all fields with one click
- Responsive layout for mobile and desktop

## Tech stack

- [React 19](https://react.dev/) with [TypeScript](https://www.typescriptlang.org/)
- [Vite](https://vite.dev/) for the dev server and build
- [Tailwind CSS v4](https://tailwindcss.com/) for styling
- [ESLint](https://eslint.org/) with `typescript-eslint` for linting

## Getting started

You need [Node.js](https://nodejs.org/) 20 or later.

```bash
git clone https://github.com/JohnsonWalker-cmd/tip-calculator-app.git
cd tip-calculator-app
npm install
npm run dev
```

Then open the URL Vite prints (usually http://localhost:5173).

## Scripts

| Command           | Description                              |
| ----------------- | ---------------------------------------- |
| `npm run dev`     | Start the development server             |
| `npm run build`   | Build for production into `dist/`        |
| `npm run preview` | Preview the production build locally     |
| `npm run lint`    | Run ESLint                               |
| `npx tsc --noEmit`| Type-check the project                   |

## Project structure

```
src/
├── components/
│   ├── Header.tsx   # App logo
│   ├── Main.tsx     # Calculator form, tip logic, and results panel
│   ├── Button.tsx   # Tip percentage button
│   └── Input.tsx    # Reusable text input
├── types.ts         # Shared prop types
├── App.tsx          # Root component
├── main.tsx         # Entry point
└── index.css        # Tailwind setup and theme
design/              # Reference designs (mobile, desktop, active states)
style-guide.md       # Colors, fonts, and breakpoints from the design
```

## How the calculation works

```
tip per person   = (bill × tip% / 100) / people
total per person = (bill + bill × tip% / 100) / people
```

If the bill or the number of people is empty or zero, both results show `$0.00`.

## Author

- GitHub: [@JohnsonWalker-cmd](https://github.com/JohnsonWalker-cmd)
