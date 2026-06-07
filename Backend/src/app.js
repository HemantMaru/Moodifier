const express = require("express");
const cookieparser = require("cookie-parser");
const cors = require("cors");
const app = express();

const authRouter = require("./routes/auth.routes");
const songRouter = require("./routes/song.routes");
app.use(express.json());
app.use(cookieparser());
app.use(
  cors({
    origin: "http://localhost:5173",
    credentials: true,
  }),
);
app.use("/api/auth", authRouter);
app.use("/api/song", songRouter);

module.exports = app;
