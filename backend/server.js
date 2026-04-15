const express = require('express');
const cors = require('cors');

const app = express();
const port = 5000;

// Allow the frontend to call this backend from another origin.
app.use(cors());

// Simple API route for learning deployment.
app.get('/', (req, res) => {
  res.json({ message: 'Hello from backend 🚀' });
});

app.listen(port, () => {
  console.log(`Backend running on http://localhost:${port}`);
});
 