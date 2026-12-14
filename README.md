# CHATXP AI V2

A simple Roman Urdu Gemini chat app with:
- Secure server-side API key (not exposed in the browser)
- Multi-turn conversation context
- New chat and saved chat history (browser localStorage)
- Delete chat and copy answer
- Responsive dark UI

## Requirements
- Node.js 20 or newer
- A Gemini API key from Google AI Studio

## Setup

1. Extract this project folder.
2. Open a terminal in the project folder.
3. Install packages:

   ```bash
   npm install
   ```

4. Copy `.env.example` to `.env`.
5. Open `.env` and replace the placeholder with your Gemini API key:

   ```env
   GEMINI_API_KEY=your_real_key_here
   PORT=3000
   ```

6. Start the server:

   ```bash
   npm start
   ```

7. Open http://localhost:3000 in your browser.

## Important security notes
- Never put your Gemini API key in `public/index.html`.
- Never upload your `.env` file to GitHub or share it publicly.
- For a public deployment, use HTTPS, add rate limiting and authentication, and set the API key as a secret/environment variable in your hosting provider.
- Chat history is stored only in this browser's localStorage. It is not synced across devices.
- The model name is configured in `server.js`; if your Google AI Studio account does not have access to it, replace it with a currently available text model from your account.

## Troubleshooting
- "API key set nahi hai": make sure `.env` exists in the project root and the key is correct.
- Model/API error: check model availability and API access in Google AI Studio.
- Port busy: change `PORT=3001` in `.env`, then open http://localhost:3001.
