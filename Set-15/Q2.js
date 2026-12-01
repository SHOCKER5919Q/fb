const express = require("express");
const http = require("http");
const url = require("url");
const EventEmitter = require("events");

const app = express();
app.use(express.json());

let patients = [];

// HTTP health-check server
http.createServer((req, res) => {
  if (req.url == "/health-check")
    res.end("Hospital Server is Healthy");
}).listen(3001);

// EventEmitter
const event = new EventEmitter();

event.on("patientAdmitted", name => {
  console.log("Patient Admitted:", name);
});

// Callback admission
function admitPatient(patient, callback) {
  setTimeout(() => {
    patients.push(patient);
    callback(patient);
  }, 500);
}

// GET all patients
app.get("/patients", (req, res) => {
  res.json(patients);
});

// GET patients by room or type using URL module
app.get("/search", (req, res) => {
  const u = url.parse(req.url, true);
  const { room, type } = u.query;

  let result = patients.filter(p =>
    (!room || p.room == room) &&
    (!type || p.type == type)
  );

  res.json(result);
});

// POST patient admission
app.post("/patients", (req, res) => {
  let patient = { id: Date.now(), ...req.body };

  admitPatient(patient, data => {
    event.emit("patientAdmitted", data.name);
    res.json(data);
  });
});

app.listen(3000, () => {
  console.log("Hospital API running");
});
