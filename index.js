// index.js
const express = require('express');
const cors = require('cors');
const app = express(); // <- THIS MUST BE DEFINED BEFORE USING app.get()

// Enable CORS for FCC testing
app.use(cors({ optionsSuccessStatus: 200 }));

// Serve static files (optional)
app.use(express.static('public'));

// Root endpoint (optional)
app.get("/", (req, res) => {
  res.send("Timestamp Microservice API");
});

// Sample endpoint (optional)
app.get("/api/hello", (req, res) => {
  res.json({ greeting: 'hello API' });
});

// Timestamp API
app.get("/api/:date?", (req, res) => {
  let dateString = req.params.date;

  // If no date is provided, use current date
  let date = dateString ? new Date(dateString) : new Date();

  // Handle Unix timestamp (numbers only)
  if (dateString && /^\d+$/.test(dateString)) {
    date = new Date(parseInt(dateString));
  }

  // Invalid date
  if (date.toString() === "Invalid Date") {
    return res.json({ error: "Invalid Date" });
  }

  // Respond with JSON
  res.json({
    unix: date.getTime(),
    utc: date.toUTCString()
  });
});

// Start server
const listener = app.listen(process.env.PORT || 3000, () => {
  console.log('Your app is listening on port ' + listener.address().port);
});
