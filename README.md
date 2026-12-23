# Playwright REST API Test: DummyJSON

A small API test script built with Playwright's `request` tool. It talks directly to a backend over HTTP. No browser opens and no UI is clicked.

## What it does

1. Logs in with `POST /auth/login` and captures the `accessToken`
2. Calls `GET /auth/me` with an `Authorization: Bearer <token>` header
3. Creates a todo with `POST /todos/add`
4. Updates a todo with `PUT /todos/1`
5. Checks every response with `expect` (status codes and returned fields) and stops with a clear message if anything is wrong

## Project structure

```
src/
  config.js   base URL, endpoints and test credentials
  bot.js      the script: login, token, requests, checks
```

## How to run

```
npm install
node src/bot.js
```

A passing run ends with `Connection closed.` and no `BOT ERROR` line.

## Notes

- This runs against the public DummyJSON sandbox, and the username and password in `config.js` are its public practice credentials.
- DummyJSON only simulates creating and updating data, so nothing is actually saved. The script checks that the server answers correctly, not that it remembers.
- Observed server behaviour: a wrong password returns 400, and a misspelled `Bearer` header returned 500.