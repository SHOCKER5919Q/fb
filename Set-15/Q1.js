const express = require("express");
const http = require("http");
const url = require("url");

const app = express();
app.use(express.json());

let employees = [
  { id: 1, name: "Ravi", salary: 20000 }
];

http.createServer((req, res) => {
  res.end("Health Check: OK");
}).listen(3001);

function calculate(salary, callback) {
  setTimeout(() => {
    callback(salary - 2000);
  }, 500);
}

app.get("/employees", (req, res) => {
  res.json(employees);
});

app.post("/employees", (req, res) => {
  let emp = { id: Date.now(), ...req.body };
  employees.push(emp);
  res.json(emp);
});

app.get("/employees/:id", (req, res) => {
  let u = url.parse(req.url);
  let id = u.pathname.split("/").pop();

  let emp = employees.find(e => e.id == id);

  if (!emp) return res.status(404).send("Not Found");

  calculate(emp.salary, pay => {
    res.json({ employee: emp, netSalary: pay });
  });
});

app.listen(3000, () => {
  console.log("Payroll API running");
});
