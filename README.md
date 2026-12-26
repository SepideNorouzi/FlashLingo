# 🌸 FlashLingo

FlashLingo is a modern flashcard application designed to make my language learning simple, organized, and enjoyable.

The application allows users to organize vocabulary into projects, review flashcards through interactive study sessions, and track learning progress in a clean, responsive interface. It works immediately in persistent demo mode and optionally supports private cloud accounts through Supabase.

Built with **React**, **TypeScript**, **Vite**, **Zustand**, and **TanStack Query**, the project focuses on scalable architecture, reusable components, and a smooth user experience.

---

## Features

- Organize flashcards into custom projects
- Create new flashcards through an intuitive modal
- Search flashcards
- Interactive flashcard study sessions
- Mark answers as correct or incorrect
- Track learned and review cards
- Responsive mobile-first design
- Persistent local demo mode
- Optional authenticated Supabase account mode with row-level security
- Keyboard, touch, and pointer-friendly study controls
- Activity streak calendar based on real learning actions
- Recent recall-accuracy progress chart
- Persistent light and dark themes

---

## Tech Stack

### Frontend

- React 19
- TypeScript
- Vite
- React Router

### State Management

- Zustand

### Server State

- TanStack React Query

### Styling

- Tailwind CSS v4
- CSS Modules

### Icons

- Lucide React

---

## Architecture

FlashLingo separates data access from the UI through repositories.

```
Components
      │
      ▼
Hooks
      │
      ▼
Repository
      │
      ▼
Demo Repository / Admin Repository
      │
      ▼
Local Zustand Store / Supabase
```

This approach makes it easy to switch between demo data and a real backend without changing the UI.

---

## Getting Started

Requirements: Node.js 20.19+ and npm 10+.

Clone the repository:

```bash
git clone https://github.com/SepideNorouzi/flashlingo.git
```

Install the exact dependency versions from the lockfile:

```bash
npm ci
```

Start the development server:

```bash
npm run dev
```

Build for production:

```bash
npm run build
```

Preview the production build:

```bash
npm run preview
```

Run all quality checks:

```bash
npm run check
```

### Optional account mode

Demo mode requires no configuration. To enable sign-up, sign-in, and cloud sync:

1. Create a Supabase project.
2. Run [`supabase/schema.sql`](supabase/schema.sql) in its SQL editor.
3. Copy `.env.example` to `.env.local`.
4. Add the project URL and public anon key to `.env.local`.

Never place a Supabase service-role key in this frontend project.

---

## Current Features

- Dashboard
- Flashcard Sessions
- Session Completion Screen
- Project Management
- Search Modal
- Settings Modal
- Add Flashcard Modal
- Responsive Desktop & Mobile Navigation
- Progress Statistics
- 12-Week Activity Heatmap
- Recent Recall-Accuracy Analytics

---

## Possible Future Improvements

- Daily Review Goals
- Flashcard Images
- Audio Pronunciation
- Import / Export Decks
- Statistics Dashboard
- Offline Support
- Multi-language Support

---

## License

This project is intended for educational and portfolio purposes.
