// Import required modules
const express = require('express'); // Express framework
const path = require('path'); // Utilities for working with file and directory paths
const dotenv = require('dotenv'); // Loads environment variables from a .env file

// Load environment variables from the .env file into process.env
// Make sure you have a file named ".env" at the project root with a PORT value.
dotenv.config();

// Create an Express application
const app = express();

// Use PORT from environment or default to 3000
const PORT = process.env.PORT || 3000;

/*
 * Middleware
 */

// Built-in middleware to parse JSON request bodies.
// This allows us to read `req.body` when the client sends JSON.
app.use(express.json());

// Custom middleware to log each incoming request with method, URL, and timestamp.
// `next()` must be called to pass control to the next middleware or route handler.
function logRequests(req, res, next) {
  const now = new Date().toISOString();
  console.log(`[${now}] ${req.method} ${req.originalUrl}`);
  next();
}
app.use(logRequests);

// Serve static files from the "public" directory.
// Files in `public/` can be requested directly (e.g., GET /index.html).
app.use(express.static(path.join(__dirname, 'public')));

/*
 * Routes
 */

// GET /
// Respond with the static HTML page located at public/index.html.
// The page itself shows "My Week 2 API!" for users who open it in a browser.
app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

// POST /user
// Accepts JSON body with `name` and `email` properties.
// Example request body: { "name": "Aphrodis", "email": "test@gmail.com" }
// If either field is missing, respond with HTTP 400 and a JSON error message.
app.post('/user', (req, res) => {
  const { name, email } = req.body;

  // Validate required fields
  if (!name || !email) {
    // 400 Bad Request for missing data
    return res.status(400).json({ error: 'Missing name or email in request body' });
  }

  // If valid, respond with a friendly greeting
  res.send(`Hello, ${name}!`);
});

// GET /user/:id
// Example: GET /user/5  -> responds with "User 5 profile"
app.get('/user/:id', (req, res) => {
  const { id } = req.params;
  res.send(`User ${id} profile`);
});

/*
 * Error handling middleware
 * This catches errors passed with `next(err)` or thrown in routes.
 * It should be defined after all other app.use() and routes.
 */
app.use((err, req, res, next) => {
  console.error('Unhandled error:', err);
  res.status(500).json({ error: 'Internal Server Error' });
});

// Start the server and listen on the configured port
app.listen(PORT, () => {
  console.log(`Server listening on port ${PORT}`);
});
