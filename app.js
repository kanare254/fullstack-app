const express = require("express");
const app = express();
app.use(express.json());

const itemRoutes = require("./routes/itemRoutes");

app.use("/items", itemRoutes);

app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({ message: "Server Error" });
});

app.listen(3000, () => {
  console.log("Server running on port 3000");
});