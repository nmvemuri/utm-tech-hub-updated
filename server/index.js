require('dotenv').config();

const path = require('path');
const express = require('express');

const app = express();
const PORT = process.env.PORT || 3000;

// Serve the existing static site from the project root.
const ROOT = path.join(__dirname, '..');
app.use(express.static(ROOT));

// Placeholder health check.
app.get('/api/health', (req, res) => {
  res.json({ status: 'ok' });
});

app.listen(PORT, () => {
  console.log(`UTM Tech Hub server listening on http://localhost:${PORT}`);
});
