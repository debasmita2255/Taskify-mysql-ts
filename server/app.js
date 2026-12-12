const express = require("express");
const app = express();
const cors = require("cors");
const cookieParser = require("cookie-parser");

require("dotenv").config();
require("./connection/conn");

const userApis = require("./controllers/user");
const taskApis = require("./controllers/task");

app.set("trust proxy", 1); //required behind Render's reverse proxy

// cors helps get the permission for the frontend to talk to backend
app.use(
  cors({
    origin: process.env.FRONTEND_URL,
    credentials: true,
  }),
);
app.use(cookieParser());
app.use(express.json());

app.get("/", (req, res) => {
  res.send("Hello from backend");
});

// API router
app.use("/api/v1", userApis);
app.use("/api/v1", taskApis);

app.listen(process.env.PORT, () => {
  console.log(`Listening on http://localhost:${process.env.PORT}`);
});
