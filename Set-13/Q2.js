const express = require("express");
const http = require("http");
const url = require("url");
const fs = require("fs");
const EventEmitter = require("events");

const app = express();
app.use(express.json());

let books = [
  { id: 1, title: "JavaScript" },
  { id: 2, title: "Python" }
];

http.createServer((req, res) => {
  if (req.url == "/status")
    res.end("Library Server Running");
  else
    res.end("Visit /status");
}).listen(3001);

const event = new EventEmitter();
event.on("Book Issued", name => {
  console.log("Book Issued:", name);
});

fs.appendFileSync("report.txt",
  "Library Report: " + new Date().toDateString() + "\n");

console.log("Blocking:", fs.readFileSync("report.txt", "utf8"));

fs.readFile("report.txt", "utf8", (err, data) => {
  if (!err) console.log("Non-blocking:", data);
});

function loanHistory(name, callback) {
  setTimeout(() => callback(name + " borrowed a book"), 500);
}

app.get("/books", (req, res) => {
  res.json(books);
});

app.post("/books/add", (req, res) => {
  let book = { id: Date.now(), ...req.body };
  books.push(book);
  event.emit("Book Issued", book.title);
  res.json(book);
});

app.get("/search", (req, res) => {
  const u = url.parse(req.url, true);
  const title = u.query.title || "";

  res.json(books.filter(b =>
    b.title.toLowerCase().includes(title.toLowerCase())
  ));
});

app.put("/books/:id", (req, res) => {
  let book = books.find(b => b.id == req.params.id);

  if (!book) return res.status(404).send("Book Not Found");

  Object.assign(book, req.body);

  loanHistory(book.title, history => {
    res.json({ book, history });
  });
});

app.listen(3000, () => console.log("Library running"));
