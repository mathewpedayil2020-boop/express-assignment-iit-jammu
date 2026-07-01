const express = require("express");
const morgan = require("morgan");

const app = express();
const PORT = 3000;

app.use(express.json());
app.use(morgan("dev"));

app.use((req, res, next) => {
  console.log("Request URL:", req.originalUrl);
  console.log("Method:", req.method);
  console.log("Time:", new Date().toLocaleString());
  console.log("IP:", req.ip);
  next();
});

app.get("/", (req, res) => {
  res.send("Welcome to Express Assignment");
});

app.get("/student/:name/:age", (req, res) => {
  res.json({
    Name: req.params.name,
    Age: req.params.age
  });
});

app.get("/search", (req, res) => {
  res.json({
    Course: req.query.course,
    Year: req.query.year
  });
});

app.post("/register", (req, res) => {
  const { name, email } = req.body;
  res.json({
    message: "Registration Successful",
    name,
    email
  });
});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
