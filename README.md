# Fusion Starter

A production-ready full-stack React application template with integrated Express server, featuring React Router 6 SPA mode, TypeScript, Vitest, Zod and modern tooling.

## 🚀 Quick Start

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build

# Start production server
npm start
```

## ✨ Features

- **React 18** with modern hooks and patterns
- **TypeScript** for full type safety
- **Express Server** with integrated API endpoints
- **React Router 6** for SPA routing
- **TailwindCSS 3** for styling
- **Vite** for fast development and building
- **Hot reload** for both client and server
- **Production ready** with multiple deployment options

## 📁 Project Structure

```
├── client/                 # React SPA frontend
│   ├── pages/             # Route components
│   ├── components/ui/     # UI component library
│   ├── lib/              # Utility functions
│   ├── App.tsx           # Main app component
│   ├── main.tsx          # React entry point
│   └── global.css        # Global styles
├── server/               # Express API backend
│   ├── index.ts          # Server setup
│   └── node-build.ts     # Production entry point
├── shared/               # Shared types
│   └── api.ts           # API interfaces
└── dist/                # Build output
```

## 🛠️ Development

The development server runs on a single port (8080) with both frontend and backend integrated. API endpoints are prefixed with `/api/`.

### Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm start` - Start production server
- `npm run typecheck` - TypeScript validation
- `npm test` - Run tests

## 🌐 API Endpoints

- `GET /api/ping` - Simple ping endpoint
- `GET /api/demo` - Demo endpoint with message

## 🎨 Styling

The project uses TailwindCSS 3 with a comprehensive design system including:
- Custom color palette
- Dark mode support
- Responsive utilities
- Modern UI components

## 📦 Deployment

The project is configured for multiple deployment options:
- **Standard**: `npm run build` + `npm start`
- **Netlify**: Pre-configured for Netlify deployment
- **Binary**: Self-contained executables

## 🔧 Configuration

- **Vite**: Configured for both client and server builds
- **TypeScript**: Strict mode enabled
- **TailwindCSS**: Custom theme and utilities
- **Express**: CORS enabled, JSON parsing, static file serving

---

Built with ❤️ using modern web technologies
