# week2-node-express

Simple Express API for Week 2 assignment.

Setup
-----

1. Copy the environment example and set your PORT (optional):

```bash
cp .env.example .env
# edit .env if you want to change PORT (or edit the provided .env file)
```

2. Install dependencies:

```bash
npm install
```

Run
---

Start the server:

```bash
npm start
```

Or, during development (requires `nodemon`):

```bash
npm run dev
```

Testing (curl)
----------------

GET homepage (static page):

```bash
curl http://localhost:3000/
```

POST /user (valid):

```bash
curl -X POST http://localhost:3000/user \
  -H "Content-Type: application/json" \
  -d '{"name":"Alice","email":"alice@example.com"}'
```

POST /user (missing fields -> 400):

```bash
curl -X POST http://localhost:3000/user \
  -H "Content-Type: application/json" \
  -d '{"name":"Bob"}'
```

GET /user/:id:

```bash
curl http://localhost:3000/user/123
```

Testing with Postman
--------------------

- Open Postman and create a new request.
- For `POST /user` set method to `POST`, URL to `http://localhost:3000/user`.
- In the "Body" tab select "raw" and choose "JSON". Paste JSON like:

```json
{
  "name": "Aphrodis",
  "email": "test@gmail.com"
}
```
- Send the request — you should receive `Hello, Aphrodis!`.

Files and where they go
-----------------------

- `server.js`: Project root — main Express server file.
- `package.json`: Project root — lists dependencies and scripts.
- `.env`: Project root — environment variables (PORT). Edit if needed.
- `public/index.html`: Static HTML served at GET `/`.
- `README.md`: Project root — this file with setup and testing instructions.
- `.gitignore`: Project root — ignores `node_modules/`.

Git (create repo and push)
---------------------------

Replace <your-github-username> with your username.

```bash
git init
git add .
git commit -m "Initial commit: week2-node-express"
git branch -M main
git remote add origin https://github.com/<your-github-username>/week2-node-express.git
git push -u origin main
```

Git (create repo and push)
---------------------------

Replace <your-github-username> with your username.

```bash
git init
git add .
git commit -m "Initial commit: week2-node-express"
git branch -M main
git remote add origin https://github.com/<your-github-username>/week2-node-express.git
git push -u origin main
```

Notes
-----

- The server reads `PORT` from the `.env` file using `dotenv`.
- JSON body parsing is enabled via `express.json()`.
- A custom request-logging middleware logs method, URL, and timestamp to the console.
- Error handling middleware returns a 500 JSON error for unexpected errors.
