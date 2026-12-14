# StudySprint v1

Status: ready-for-agent

A flashcard app: decks of cards, studied with Leitner boxes.

## Scope

- Create, rename and delete decks.
- Add, edit and delete cards in a deck. Front and back are required, max 200 characters each, checked on the server.
- Study mode with Leitner boxes:
  - There are 5 boxes. New cards start in box 1.
  - A correct answer moves the card up one box. A wrong answer sends it back to box 1.
  - Boxes 1 to 5 come due after 1, 2, 4, 8 and 16 days. New cards are due immediately.
- Single user, no login. Anyone with the deployed URL can edit the decks.

## Constraints

- Next.js (App Router, TypeScript), Tailwind, Supabase Postgres, Vitest. Deployed on Vercel.
- No AI or paid APIs.
- `SUPABASE_SECRET_KEY` is used only in server code.

## Tickets

1. Create and list decks
2. Manage cards
3. Study mode
4. Finish up
