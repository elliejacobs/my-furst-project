# My First Project

A modern React web application built with Vite, TypeScript, and a beautiful, responsive design system.

## 🚀 Getting Started

### Prerequisites

Make sure you have [Node.js](https://nodejs.org/) installed (version 18 or higher recommended).

### Installation

1. Install dependencies:
```bash
npm install
```

2. Start the development server:
```bash
npm run dev
```

3. Open your browser and navigate to the URL shown in the terminal (usually `http://localhost:5173`)

## 📁 Project Structure

```
my-furst-project/
├── src/
│   ├── App.tsx          # Main app component
│   ├── App.css          # Component styles
│   ├── main.tsx         # Entry point
│   └── index.css        # Global styles and design tokens
├── index.html           # HTML template
├── package.json         # Dependencies and scripts
├── tsconfig.json        # TypeScript configuration
└── vite.config.ts       # Vite configuration
```

## 🎨 Design System

This project includes a basic design system with:

- **Color tokens**: Primary, secondary, and neutral colors
- **Spacing scale**: Consistent spacing values (4px, 8px, 16px, etc.)
- **Typography**: Font sizes and weights
- **Components**: Reusable button and card components

All design tokens are defined in `src/index.css` using CSS variables, making them easy to customize.

## 🛠️ Available Scripts

- `npm run dev` - Start development server with hot reload
- `npm run build` - Build for production
- `npm run preview` - Preview production build locally
- `npm run lint` - Run ESLint to check code quality

## 📚 Learning Resources

### Key React Concepts Used

- **Components**: Reusable pieces of UI (like `App.tsx`)
- **State**: The `useState` hook tracks the counter value
- **Event Handlers**: `onClick` handlers respond to user interactions
- **Conditional Rendering**: The reset button only shows when count > 0

### What is Vite?

Vite is a build tool that provides:
- ⚡ Lightning-fast development server
- 🔥 Instant hot module replacement (changes appear immediately)
- 📦 Optimized production builds

### What is TypeScript?

TypeScript adds type checking to JavaScript, helping catch errors before they happen. It's like having a spell-checker for your code!

## 🎯 Next Steps

- Add more components to build out your app
- Customize the design tokens in `src/index.css`
- Explore React hooks like `useEffect` for side effects
- Add routing with React Router if you need multiple pages
- Integrate with APIs to fetch real data

## 📝 Notes

This is a client-side only application. For backend functionality, you'll need to set up a separate API server.

---

Happy coding! 🎉


