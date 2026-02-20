const express = require('express');
const path = require('path');
const app = express();

// Serve static files (adjust to your folder)
app.use(express.static(path.join(__dirname, 'public')));

// Fallback for SPA routes
app.get(/.*/, (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'login.html'));
});

app.listen(5500, () => console.log('Server running on http://localhost:5500'));
