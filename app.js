const express = require("express");
const app = express();

app.use(express.json());

let items = [
  { id: 1, name: "Item One" },
  { id: 2, name: "Item Two" },
];

app.get("/", (req, res) => {
  res.send("API is running 🚀");
});

app.get("/items", (req, res) => {
  res.json(items);
});

app.get("/items/:id", (req, res) => {
  const id = parseInt(req.params.id);
  const item = items.find(i => i.id === id);
  if (!item) return res.status(404).json({ message: "Item not found" });
  res.json(item);
});

app.post("/items", (req, res) => {
  const { name } = req.body;
  if (!name) return res.status(400).json({ message: "Name is required" });

  const newId = items.length > 0 ? Math.max(...items.map(i => i.id)) + 1 : 1;
  const newItem = { id: newId, name };
  items.push(newItem);
  res.status(201).json(newItem);
});

app.put("/items/:id", (req, res) => {
  const id = parseInt(req.params.id);
  const item = items.find(i => i.id === id);
  if (!item) return res.status(404).json({ message: "Item not found" });

  const { name } = req.body;
  if (!name) return res.status(400).json({ message: "Name is required" });

  item.name = name;
  res.json(item);
});

app.delete("/items/:id", (req, res) => {
  const id = parseInt(req.params.id);
  const index = items.findIndex(i => i.id === id);
  if (index === -1) return res.status(404).json({ message: "Item not found" });

  const deletedItem = items.splice(index, 1);
  res.json(deletedItem[0]);
});

const PORT = 3000;
app.listen(PORT, () => console.log(`Server running on http://localhost:${PORT}`));