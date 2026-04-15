const express = require('express');
const cors = require('cors');
const path = require('path');

const app = express();
const port = 5000;
const publicPath = path.join(__dirname, 'public');

// Allow the frontend to call this backend from another origin.
app.use(cors());

// Serve static files from the 'public' directory.
app.use(express.static(publicPath));


// Simple API route for learning deployment.
app.get('/', (req, res) => {
  res.json({ message: 'Hello from backend 🚀' });
});

app.listen(port, () => {
  console.log(`Backend running on http://localhost:${port}`);
});
 