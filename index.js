const express = require("express");
const { logger, validateUser } = require("./middleware");

const app = express();
app.use(express.json());
app.use(logger);

let users = [];
let id = 1;

// GET all users
app.get("/users", (req, res) => {
  res.json(users);
});

// GET user by id
app.get("/users/:id", (req, res) => {
  const user = users.find(u => u.id == req.params.id);
  if (!user) return res.status(404).send("User not found");
  res.json(user);
});

// POST create user
app.post("/users", validateUser, (req, res) => {
  const user = {
    id: id++,
    name: req.body.name,
    email: req.body.email
  };

  users.push(user);
  res.status(201).json(user);
});

// PUT update user
app.put("/users/:id", validateUser, (req, res) => {
  const user = users.find(u => u.id == req.params.id);

  if (!user) return res.status(404).send("User not found");

  user.name = req.body.name;
  user.email = req.body.email;

  res.json(user);
});

// DELETE user
app.delete("/users/:id", (req, res) => {
  users = users.filter(u => u.id != req.params.id);
  res.send("User deleted");
});

app.listen(3000, () => {
  console.log("Server running on port 3000");
});
