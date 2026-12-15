# ChatGPT Clone

[Live Demo](https://chatgpt-clone-eight-rosy.vercel.app)

A React/Vite chat frontend with an Express API, MySQL conversation storage, and
Google Gemini responses.

## Run locally

1. Install the frontend and server dependencies with `npm ci` in each folder.
2. Set the server environment variables listed below.
3. Start the API with `npm run dev` from `Server`.
4. Start the frontend with `npm run dev` from `frontend`.

The frontend defaults to `http://localhost:3000/api`. Set
`VITE_API_BASE_URL` in the frontend environment when using another API URL.

### Server environment

| Variable | Required | Description |
| --- | --- | --- |
| `DB_HOST` | Yes | MySQL hostname |
| `DB_PORT` | No | MySQL port; defaults to TiDB's `4000` |
| `DB_USER` | Yes | MySQL username |
| `DB_PASSWORD` | Yes | MySQL password |
| `DB_NAME` | Yes | MySQL database name |
| `DB_SSL` | No | Set to `true` to enable TLS (required by TiDB Cloud) |
| `GEMINI_API_KEY` | Yes | Google Gemini API key |
| `PORT` | No | API port; defaults to `5000` |
| `GEMINI_MODEL` | No | Gemini model; defaults to `gemini-3.5-flash-lite` |

For local MariaDB/MySQL, set `DB_PORT=3306` and `DB_SSL=false`. Never commit
`.env` files or put database credentials in frontend variables.

## Deploy on Vercel

Create two Vercel projects from this repository. Vercel's Hobby plan can host
the static frontend and the Express API as a function:

1. **API:** import the repository, set the Root Directory to `Server`, and
   configure `DB_HOST`, `DB_PORT`, `DB_USER`, `DB_PASSWORD`, `DB_NAME`,
   `DB_SSL=true`, and `GEMINI_API_KEY` in the project's Environment Variables.
   The Express app is exported from `Server/index.js` for Vercel Functions.
2. **Frontend:** import the same repository again, set the Root Directory to
   `frontend`, and set `VITE_API_BASE_URL` to the API project's URL followed by
   `/api` (for example, `https://your-api.vercel.app/api`).

Create the `conversations` table in TiDB by running `Server/db/schema.sql`
against your database. Add application credentials only in Vercel's
environment-variable settings, never in the repository.
