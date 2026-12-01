const express = require("express");
const mongoose = require("mongoose");
const fs = require("fs");
const EventEmitter = require("events");
const app = express();
app.use(express.json());
const e = new EventEmitter();
mongoose.connect("mongodb://127.0.0.1:27017/college");
const Student = mongoose.model("Student", {
  name: String,
  age: Number
});
e.on("created", () => console.log("Student Created"));
app.get("/", (req, res) => res.redirect("/students"));
app.get("/students", async (req, res) => {
  res.json(await Student.find());
});
app.post("/students", async (req, res) => {
  const s = await Student.create(req.body);
  e.emit("created");
  res.json(s);
});
app.put("/students/:id", async (req, res) => {
  res.json(await Student.findByIdAndUpdate(
    req.params.id, req.body, { new: true }
  ));
});
app.delete("/students/:id", async (req, res) => {
  await Student.findByIdAndDelete(req.params.id);
  res.send("Deleted");
});
fs.writeFileSync("report.txt", "Student Report");
console.log("Blocking read:", fs.readFileSync("report.txt", "utf8"));
fs.readFile("report.txt", "utf8", (err, data) => console.log("Non-blocking read:", data));
app.listen(3000, () => console.log("Server Running"));
