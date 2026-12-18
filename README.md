# 🤖 ChatGPT Clone

A full-stack AI chat application featuring a **React + Vite** frontend, an **Express.js** backend, **MySQL/TiDB** conversation storage, and intelligent responses powered by **Google Gemini**.

<p align="center">
  <a href="https://chatgpt-clone-eight-rosy.vercel.app">
    <img src="https://img.shields.io/badge/🚀_Live_Demo-Try_It_Now-10A37F?style=for-the-badge" alt="Live Demo"/>
  </a>
</p>

<p align="center">
  <a href="https://chatgpt-clone-eight-rosy.vercel.app">🌐 Open the Live Application</a>
  ·
  <a href="https://github.com/suyamode/chatgpt-clone">💻 View Source Code</a>
</p>

---

## ✨ Overview

This project recreates an AI-powered conversational experience with a modern React interface and a backend that handles API communication, AI-generated responses, and persistent conversation storage.

## 🛠️ Tech Stack

| Technology | Purpose |
|---|---|
| React | Frontend user interface |
| Vite | Frontend development and build tooling |
| Express.js | Backend API |
| MySQL / TiDB Cloud | Conversation storage |
| Google Gemini | AI-generated responses |
| Axios | HTTP communication |

## 🚀 Run Locally

### Prerequisites

- Node.js and npm
- MySQL or TiDB Cloud database
- Google Gemini API key

### 1. Clone the repository

```bash
git clone https://github.com/suyamode/chatgpt-clone.git
cd chatgpt-clone
```

### 2. Install dependencies

Install dependencies separately in both application folders:

```bash
cd Server
npm ci

cd ../frontend
npm ci
```

### 3. Configure environment variables

Configure the server environment variables in a `.env` file inside `Server`.

### Server environment variables

| Variable | Required | Description |
|---|---|---|
| `DB_HOST` | Yes | MySQL database hostname |
| `DB_PORT` | No | Database port; defaults to TiDB's `4000` |
| `DB_USER` | Yes | Database username |
| `DB_PASSWORD` | Yes | Database password |
| `DB_NAME` | Yes | Database name |
| `DB_SSL` | No | Set to `true` to enable TLS |
| `GEMINI_API_KEY` | Yes | Google Gemini API key |
| `PORT` | No | API port; defaults to `5000` |
| `GEMINI_MODEL` | No | Gemini model; defaults to `gemini-3.5-flash-lite` |

For local MariaDB/MySQL installations, use:

```env
DB_PORT=3306
DB_SSL=false
```

### 4. Configure the frontend

The frontend defaults to:

```env
VITE_API_BASE_URL=http://localhost:3000/api
```

If your API runs at another address, configure `VITE_API_BASE_URL` in the frontend environment.

### 5. Start the application

Open two terminals.

**Terminal 1 — Backend**

```bash
cd Server
npm run dev
```

**Terminal 2 — Frontend**

```bash
cd frontend
npm run dev
```

The frontend and backend will now run independently.

## ☁️ Deployment with Vercel

The application uses two separate Vercel projects connected to the same GitHub repository.

### 1. Deploy the backend API

- Import the repository into Vercel.
- Set the Root Directory to `Server`.
- Configure the required database and Gemini environment variables.
- Set `DB_SSL=true` when using TiDB Cloud.
- The Express application is exported from `Server/index.js` for Vercel Functions.

### 2. Deploy the frontend

- Import the same repository as another Vercel project.
- Set the Root Directory to `frontend`.
- Configure `VITE_API_BASE_URL` using your deployed API URL followed by `/api`.

Example:

```env
VITE_API_BASE_URL=https://your-api.vercel.app/api
```

### 3. Set up the database

Run the SQL schema against your TiDB database:

```text
Server/db/schema.sql
```

This creates the required `conversations` table.

## 🔐 Security Notes

- Never commit `.env` files or database credentials.
- Keep database credentials exclusively in server-side environment variables.
- Never expose database passwords or private API credentials through frontend variables.
- Remember that Vite variables prefixed with `VITE_` are exposed to the browser.

## ⚖️ Disclaimer

This is an independent educational and portfolio project. It is not affiliated with or endorsed by OpenAI.

---

<p align="center">
  Built with ❤️ using React, Express, MySQL, and Google Gemini.
</p>
