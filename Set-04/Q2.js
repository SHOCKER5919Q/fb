const express = require("express");
const http = require("http");
const url = require("url");
const fs = require("fs");

const app = express();
app.use(express.json());

let employees = [
  { id: 1, name: "Ravi", salary: 20000 }
];

// Separate health check server
http.createServer((req, res) => {
  res.end("Payroll Server is Running");
}).listen(3001);

// Callback payroll calculation
function calculate(salary, callback) {
  setTimeout(() => callback(salary - 2000), 500);
}

// GET all employees
app.get("/employees", (req, res) => {
  res.json(employees);
});

// POST employee
app.post("/employees", (req, res) => {
  const emp = { id: Date.now(), ...req.body };
  employees.push(emp);
  res.json(emp);
});

// GET employee by ID using URL module
app.get("/employees/:id", (req, res) => {
  const u = url.parse(req.url);
  const id = u.pathname.split("/").pop();
  const emp = employees.find(e => e.id == id);

  if (!emp) return res.status(404).send("Employee Not Found");

  calculate(emp.salary, (pay) => {
    res.json({ employee: emp, netSalary: pay });
  });
});

// Blocking and non-blocking FS
fs.writeFileSync("report.txt", "Payroll Report");
console.log("Blocking read:", fs.readFileSync("report.txt", "utf8"));

fs.readFile("report.txt", "utf8", (err, data) => {
  if (!err) console.log("Non-blocking read:", data);
});

app.listen(3000, () => console.log("Server running on 3000"));
