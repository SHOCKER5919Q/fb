const express = require("express");
const mongoose = require("mongoose");
const fs = require("fs");
const EventEmitter = require("events");
const app = express();
app.use(express.json());
const e = new EventEmitter();
// MongoDB connection
mongoose.connect("mongodb://127.0.0.1:27017/college");
// Student model
const Student = mongoose.model("Student", {
  name: String,
  age: Number
});
// Event
e.on("created", () => console.log("Student Created"));
// Redirect
app.get("/", (req, res) => res.redirect("/students"));
// READ
app.get("/students", async (req, res) => {
  res.json(await Student.find());
});
// CREATE
app.post("/students", async (req, res) => {
  const s = await Student.create(req.body);
  e.emit("created");
  res.json(s);
});
// UPDATE
app.put("/students/:id", async (req, res) => {
  res.json(await Student.findByIdAndUpdate(
    req.params.id, req.body, { new: true }
  ));
});
// DELETE
app.delete("/students/:id", async (req, res) => {
  await Student.findByIdAndDelete(req.params.id);
  res.send("Deleted");
});
// Blocking and non-blocking FS
fs.writeFileSync("report.txt", "Student Report");
fs.readFile("report.txt", () => console.log("File Read"));
app.listen(3000, () => console.log("Server Running"));
