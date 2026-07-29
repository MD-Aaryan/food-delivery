# QuickBite Delivery 🍔

A modern food delivery web application built with **React 19**, **TypeScript**, and **Vite**. Features a responsive UI with Tailwind CSS, smooth animations via Framer Motion, and a cart system powered by Context + useReducer.

## Tech Stack

![React](https://img.shields.io/badge/React-20232A?style=flat&logo=react&logoColor=61DAFB)
![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?style=flat&logo=typescript&logoColor=white)
![Vite](https://img.shields.io/badge/Vite-646CFF?style=flat&logo=vite&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-06B6D4?style=flat&logo=tailwind-css&logoColor=white)

## Features

- **Menu** — Browse & search dishes with category filters
- **Cart** — Add/remove items, adjust quantities, real-time summary
- **Checkout** — Delivery form with Stripe-style mock payment
- **Order Confirmation** — Post-purchase success page
- **Responsive Design** — Mobile-first, works on all screen sizes
- **Loading Skeletons** — Smooth loading states across all pages
- **Animations** — Page transitions and micro-interactions via Framer Motion

## Getting Started

```bash
# Install dependencies
npm install

# Start dev server (port 5173)
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview

# Lint the codebase
npm run lint
```

## Project Structure

```
src/
├── main.tsx                   # Entry point
├── App.tsx                    # Root component with view routing
├── index.css                  # Tailwind directives & global styles
├── components/                # Shared components
│   ├── Navbar.tsx
│   ├── Footer.tsx
│   ├── Skeleton.tsx
│   └── StripePayment.tsx
├── context/
│   └── CartContext.tsx         # Cart state (useReducer + Context)
├── hooks/
│   └── usePageLoader.ts       # Simulated loading hook
└── pages/                     # Page-level components
    ├── Home.tsx
    ├── Menu.tsx
    ├── Cart.tsx
    ├── Checkout.tsx
    ├── OrderConfirmed.tsx
    ├── About.tsx
    ├── Contact.tsx
    └── Partners.tsx
```

## Scripts

| Command           | Description                   |
| ----------------- | ----------------------------- |
| `npm run dev`     | Start Vite dev server         |
| `npm run build`   | TypeScript check + Vite build |
| `npm run preview` | Preview production build      |
| `npm run lint`    | Run ESLint across the project |


