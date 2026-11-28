# ECOHELP — updated project

## What changed
1. Simplified the desktop navbar and increased spacing.
2. Made the report modal close button more visible; added backdrop and Escape-key closing.
3. Removed visible demo username/password helper text from the login dialog.
4. Added a server-side Telegram notification endpoint for new citizen reports.

## Telegram setup on Vercel
In Vercel → Project → Settings → Environment Variables, add:
- `TELEGRAM_BOT_TOKEN` — the bot token from BotFather
- `TELEGRAM_ADMIN_CHAT_ID` — the administrator chat ID

Redeploy the project after adding the variables. The bot must have been started by the administrator (send `/start` to the bot) before it can send a private message.

The browser calls `/api/telegram`; the bot token exists only in the server environment. Do not add it to `index.html`, `app.js`, or `style.css`.

## Important authentication limitation
This project is a standalone HTML/CSS/JavaScript prototype and currently uses demo role checks in browser JavaScript. Hiding the demo credentials in the UI does NOT make those checks secure. Before real public deployment, replace this demo login with server-side authentication (for example Supabase Auth) and enforce role permissions on the backend. Do not use the current demo credentials for real accounts.

## Local preview
The Telegram API route requires a Vercel-compatible serverless runtime. Opening `index.html` directly from disk will show the UI, but `/api/telegram` will not work until deployed to Vercel or run with Vercel CLI.
