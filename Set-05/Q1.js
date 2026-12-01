const http = require("http");
const url = require("url");
const EventEmitter = require("events");
const express = require("express");

const app = express();
app.use(express.json());

const event = new EventEmitter();

// HTTP server for about page
http.createServer((req, res) => {
  if (req.url == "/about") {
    res.end("Welcome to Restaurant");
  } else {
    res.end("Visit /about");
  }
}).listen(3001);

// Menu
const menu = [
  { name: "Pizza", category: "pizza", price: 200 },
  { name: "Burger", category: "burger", price: 100 },
  { name: "Pasta", category: "pasta", price: 150 }
];

// URL module for query parsing
app.get("/menu", (req, res) => {
  const u = url.parse(req.url, true);
  const category = u.query.category;

  res.json(category
    ? menu.filter(m => m.category == category)
    : menu);
});

// Callback bill calculation
function calculateBill(price, callback) {
  setTimeout(() => callback(price + 20), 500);
}

// EventEmitter
event.on("orderReceived", order => {
  console.log("Order Received:", order);
});

// Place order
app.post("/order", (req, res) => {
  const { name, price } = req.body;

  event.emit("orderReceived", name);

  calculateBill(price, bill => {
    res.json({ order: name, totalBill: bill });
  });
});

app.listen(3000, () => console.log("Restaurant running"));
