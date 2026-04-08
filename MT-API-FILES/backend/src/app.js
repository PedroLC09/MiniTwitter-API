require("dotenv").config();
const express = require("express");
const cors = require("cors");


const authRoutes = require("./routes/auth.routes");
const userRoutes = require("./routes/users.routes");
const { errorHandler } = require("./middlewares/error.middleware");

const app = express();
app.use(cors());
app.use(express.json());

app.get("/health", (req, res) => res.json({ ok: true }));

app.post("/auth/register", (req, res) => res.json(req.body));

app.post("/auth/login", (req, res) => res.json(req.body));

app.post("/posts/post", (req, res) => res.json(req.body));

app.get("/posts/post", (req,res) => res.json(req.body));

app.get("/auth/register", (req, res) => res.json(req.body));

app.use("/auth", authRoutes);
app.use("/users", userRoutes);

app.use(errorHandler);

module.exports = app;
