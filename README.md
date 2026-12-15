# ChatGPT Clone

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
| `DB_USER` | Yes | MySQL username |
| `DB_PASSWORD` | Yes | MySQL password |
| `DB_NAME` | Yes | MySQL database name |
| `GEMINI_API_KEY` | Yes | Google Gemini API key |
| `PORT` | No | API port; defaults to `5000` |
| `GEMINI_MODEL` | No | Gemini model; defaults to `gemini-1.5-flash` |

Never commit `.env` files or put credentials in frontend variables.

## Deploy on Railway

Create a Railway project from this GitHub repository and add a MySQL service.
Create two app services from the same repository:

1. **API:** set the root directory to `/Server`. The included
   `Server/railway.json` installs dependencies and starts the Express API.
   Add `DB_HOST`, `DB_USER`, `DB_PASSWORD`, and `DB_NAME` as Railway variables,
   referencing the MySQL service's `MYSQLHOST`, `MYSQLUSER`, `MYSQLPASSWORD`,
   and `MYSQLDATABASE` variables. Add `GEMINI_API_KEY` as a secret variable.
2. **Frontend:** set the root directory to `/frontend`. The included
   `frontend/railway.json` builds and serves the static app. Set
   `VITE_API_BASE_URL` to the API's public URL followed by `/api` (for example,
   `https://your-api-domain.up.railway.app/api`).

Run `Server/db/schema.sql` against the Railway MySQL database before using the
chat history endpoints. Add application credentials only in Railway's
environment-variable settings, never in the repository.
