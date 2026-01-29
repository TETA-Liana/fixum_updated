# Fixum Solutions Portfolio

A modern single-page portfolio for **Fixum Solutions**, built with **Angular 17** and **Tailwind CSS**, showcasing professional IT services.

## Tech Stack

- **Angular 17** (SPA, routing-ready)
- **TypeScript 5**
- **Tailwind CSS 3** (with custom theme and utilities)
- **PostCSS + Autoprefixer**

## Getting Started

### 1. Install dependencies

From the project root:

```bash
npm install
```

### 2. Run the development server

```bash
npm start
```

This runs `ng serve` and starts the Angular dev server on:

- http://localhost:4200

The app will live-reload as you edit source files.

### 3. Production build

```bash
npm run build
```

The optimized build will be output to `dist/fixum-solutions/`.

## Project Structure

Key paths:

- `angular.json` – Angular workspace & build configuration
- `src/main.ts` – Angular bootstrapping
- `src/index.html` – HTML document shell (includes Inter font)
- `src/styles.css` – Global styles & Tailwind entry
- `src/app/` – Angular application code
  - `components/` – Feature components (hero, services, contact, etc.)

## Styling & Tailwind Setup

Tailwind is configured for Angular via:

- `postcss.config.js`
- `tailwind.config.js`
- `src/styles.css`

### Tailwind config

`tailwind.config.js` declares where Tailwind should scan for class names and extends the design system:

- **content**: `./src/**/*.{html,ts}`
- **theme.extend.colors.primary**: `primary-50` → `primary-900` (used throughout for brand color)
- **fontFamily.sans**: Inter + system UI
- **plugins**: `tailwindcss-animate`

### Global styles (`src/styles.css`)

`styles.css` wires Tailwind into Angular and defines some global utilities:

- `@tailwind base;`
- `@tailwind components;`
- `@tailwind utilities;`
- Global transitions and smooth scrolling
- Utility classes, for example:
  - `.btn-primary` / `.btn-secondary` – primary & secondary buttons
  - `.section-padding` – consistent vertical spacing
  - `.container-max` – max-width + centered content
  - `.gradient-text` – brand gradient heading text

These are used across components to keep the UI consistent and well structured.

## Development Notes

- New Angular components will, by default, use SCSS per `angular.json` schematics configuration, but you can keep using Tailwind utility classes and global utilities from `styles.css`.
- When adding new templates or components, ensure class names are standard Tailwind or based on the utilities defined in `styles.css` so they are picked up by Tailwind’s JIT compiler.

## Scripts

From `package.json`:

- `npm start` – run dev server (`ng serve`)
- `npm run build` – production build
- `npm test` – run unit tests (if/when added)

## License

Internal / proprietary use for Fixum Solutions (update this section if you intend to open-source the project).
