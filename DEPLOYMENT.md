# Cloud Deployment Guide

This repository contains a React/Vite frontend and a Spring Boot/MySQL backend.

## Deployment layout

- Frontend: Vercel (project root: `frontend`)
- Backend: Render Docker web service (service root: `backend`)
- Database: Railway MySQL (use a persistent volume)

Free hosting plans can sleep, have limited resources, and may change. Check each provider's current pricing before creating resources.

## 1. Create the MySQL database on Railway

1. Sign in at https://railway.com/.
2. Create a project and add a MySQL database.
3. Open the MySQL service's Variables/Connect section and copy the host, port, database name, username, and password.
4. Keep the database credentials private. Do not commit them to GitHub.

Construct the JDBC URL for the Spring Boot service:

`jdbc:mysql://HOST:PORT/DATABASE?useSSL=true&allowPublicKeyRetrieval=true&serverTimezone=UTC`

Use the exact host, port, and database name Railway provides.

## 2. Deploy the Spring Boot backend on Render

1. Sign in at https://render.com/ and connect GitHub.
2. Choose **New > Web Service**, then select `nani6206/employee-management-system`.
3. Choose Docker as the runtime.
4. Set **Root Directory** to `backend`; use `Dockerfile` as the Dockerfile path.
5. In Railway, generate/use the MySQL **TCP Proxy** host and port for connections from Render. Do not use Railway's private/internal hostname because Render is hosted outside Railway.
6. Add these environment variables:

| Key | Value |
| --- | --- |
| `DATABASE_URL` | JDBC URL from Railway |
| `DB_USERNAME` | Railway MySQL username |
| `DB_PASSWORD` | Railway MySQL password |
| `APP_CORS_ORIGIN` | Your Vercel frontend URL, e.g. `https://your-project.vercel.app` |

7. Deploy and copy the Render URL, e.g. `https://your-api.onrender.com`.

Test the API at `https://your-api.onrender.com/api/employees`.

## 3. Deploy the React frontend on Vercel

1. Sign in at https://vercel.com/ and import the same GitHub repository.
2. Set **Root Directory** to `frontend`.
3. Framework preset: Vite. Build command: `npm run build`. Output directory: `dist`.
4. Add environment variable:
   - Key: `VITE_API_BASE_URL`
   - Value: your Render backend URL, without a trailing slash, e.g. `https://your-api.onrender.com`
5. Deploy.

## 4. Finish the CORS connection

Copy the final Vercel domain and make sure Render's `APP_CORS_ORIGIN` exactly matches it, including `https://`. Save the variable and redeploy the backend.

## 5. Verify CRUD

On the public Vercel site, test adding, listing, editing, deleting, and searching employees. Confirm that records remain after refreshing the page.

## Important

- Never place MySQL credentials in frontend environment variables or source code.
- Never commit a real `.env` file or passwords.
- Render free web services may spin down after inactivity. Railway's Free plan has a limited monthly usage credit; monitor usage and confirm current plan limits.
- This is a learning/demo deployment, not a hardened production HR system. Add authentication, authorization, HTTPS-only database access, and stronger validation before storing real employee data.
