# Chat AI — Mobile-first Frontend Prototype

React + Vite + TailwindCSS v4 + Zustand + React Router

## Features

- Create multiple AI contacts (name, role, personality)
- WhatsApp-like chat UI with bubbles and timestamps
- Per-contact message history with localStorage persistence
- Mock AI replies with "Thinking" typing indicator
- Contact status (Online/Thinking)
- Edit or delete contacts
- Dark/Light mode toggle

## Getting Started

1) Install dependencies

```bash
npm install
```

2) Start dev server

```bash
npm run dev
```

Then open the printed local URL in your browser.

3) Build for production

```bash
npm run build
npm run preview
```

## Project Structure

- `src/store/chatStore.ts`: Zustand store with localStorage persistence
- `src/pages/ChatList.tsx`: Contact list and new contact modal trigger
- `src/pages/ChatScreen.tsx`: Chat UI and input box
- `src/components/NewContactModal.tsx`: Create/Edit contacts
- `src/components/MessageBubble.tsx`: Chat bubbles
- `src/components/ThemeToggle.tsx` + `src/hooks/useTheme.ts`: Theme logic

## Notes

- The AI reply is a simple placeholder that echoes the user's message in the contact's style. Replace it later with your API call.
- Data keys are stored under `localStorage['chat-ai-store']`.
