import express from "express";
import cors from "cors";
import cookieParser from "cookie-parser";
import bodyParser from "body-parser";

const app = express();

// CORS MIDLLEWARE
app.use(
  cors({
    origin: process.env.CORS_ORIGIN,
    credientials: true,
  })
);

app.use(cookieParser());

app.set("view engine", "ejs");

// EXPRESS MIDLLEWARE
app.use(express.json({ limit: "16kb" }));
app.use(express.urlencoded({ extended: true, limit: "16kb" }));
app.use(express.static("public"));

import userRouter from "./routes/user.routes.js";
app.use("/api/v1/user", userRouter);

export { app };
