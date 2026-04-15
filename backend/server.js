const express = require('express');
const cors = require('cors');
const path = require('path');
const ejs = require('ejs');

const app = express();
const port = 5000;
// Allow the frontend to call this backend from another origin.
app.use(cors());

// Serve static files from the 'public' directory.
app.use(express.urlencoded({ extended: true }));
app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));


// Simple API route for learning deployment.
app.get('/', (req, res) => {
  const message = 'Hello from the backend!';
  res.render('index.ejs' , { message });
});

app.listen(port, () => {
  console.log(`Backend running on http://localhost:${port}`);
});
 