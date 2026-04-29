const express = require("express");
const cors = require("cors");

const app = express();
const PORT = 5000;

app.use(cors());
app.use(express.json());

let orders = [];

app.get("/", (req, res) => {
  res.json({ message: "Mini shop backend is running" });
});

app.get("/api/orders", (req, res) => {
  res.json(orders);
});

app.post("/api/orders", (req, res) => {
  const { customer, items, totalPrice } = req.body;

  if (!customer || !items || !totalPrice) {
    return res.status(400).json({ message: "Missing data" });
  }

  const newOrder = {
    id: Date.now(),
    customer,
    items,
    totalPrice,
    createdAt: new Date().toISOString(),
  };

  orders.push(newOrder);

  res.status(201).json({
    message: "Order created successfully",
    order: newOrder,
  });
});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});