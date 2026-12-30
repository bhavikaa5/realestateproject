# Task management API

A standalone Node.js and Express API for Osumare’s backend exercise. It runs locally, independently of the landing page. Tasks live in memory and disappear when the process stops.

[API examples](docs/API.md) · [Approach and algorithm report](docs/REPORT.md)

## Run locally

Use Node.js 22 or newer and npm. From the extracted project folder containing this README, run the last two commands below. To start from GitHub, run all four.

```sh
git clone --branch backend-assignment --single-branch https://github.com/bhavikaa5/realestateproject.git
cd realestateproject/backend
npm ci
npm start
```

Open http://127.0.0.1:4000/tasks. A fresh server returns `[]`. No database or API key is required. Use `npm run dev` for automatic restarts on edits.

## Test

- `npm test` starts isolated HTTP servers for seven automated tests.
- `bash test/smoke.sh` runs eight curl checks on a separate server and shuts it down. Use Bash with curl, including Git Bash on Windows. Set `SMOKE_PORT` if port 4187 is in use.

## Optional write protection

The default demo accepts reads and writes on localhost. To restrict writes, copy `.env.example` to `.env`, enter a private random value for `TASK_WRITE_TOKEN`, and launch with `node --env-file=.env src/server.js`. The same file can override `PORT`. Never commit the token.

Add the header `Authorization: Bearer YOUR_TOKEN` to POST, PUT and DELETE. Both GET routes stay public. This is a shared writer credential with no individual accounts.

## Files

- [src/app.js](src/app.js) defines routes, access checks and JSON errors.
- [src/tasks.js](src/tasks.js) validates fields and processes list queries.
- [src/server.js](src/server.js) starts the listener.
- [test/api.test.js](test/api.test.js) checks behaviour over HTTP.

This is an AI-assisted reference implementation. The assignment rules exclude copied AI code.
