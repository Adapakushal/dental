const express = require("express");
const app = express();
const port = 3000;

app.use(express.json());

let items = {};

// Home route
app.get("/", (req, res) => {
  res.send("Welcome to the Item API!");
});

// CREATE
app.post("/items/:id", (req, res) => {
  items[req.params.id] = req.body.item;
  res.json({ message: "Item created", item: items[req.params.id] });
});

// READ
app.get("/items/:id", (req, res) => {
  const item = items[req.params.id];
  if (item) res.json({ item });
  else res.status(404).json({ message: "Item not found" });
});

// UPDATE
app.put("/items/:id", (req, res) => {
  items[req.params.id] = req.body.item;
  res.json({ message: "Item updated", item: items[req.params.id] });
});

// DELETE
app.delete("/items/:id", (req, res) => {
  const deleted = items[req.params.id];
  delete items[req.params.id];
  if (deleted)
    res.json({ message: "Item deleted", item: deleted });
  else
    res.status(404).json({ message: "Item not found" });
});

app.listen(port, "0.0.0.0", () =>
  console.log(`Server running on ${port}`)
);
