const express = require("express");

const app = express();

// Middleware
app.use(express.json());

// Route
app.get("/", (req, res) => {
  res.send("API is running 🚀");
});

app.get("/hello", (req, res) => {
  res.json({ message: "Hello world 👋" });
});

const PORT = 3000;
app.listen(PORT, () => console.log(`Server running on http://localhost:${PORT}`));