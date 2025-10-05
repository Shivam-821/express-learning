// step 1
import express from "express";
import cors from "cors";

//step 8
import cookieParser from "cookie-parser";
import path from "path"

// step 1
const app = express();

app.set("view engine", "ejs");
app.set("views", path.join("views"));
// common middleware
app.use(
  cors({
    origin: process.env.CORS_ORIGIN,
    credentials: true,
  })
);
// express middleware
app.use(express.json({ limit: "16Kb" })); // allow all kind of json data but with a limit of 16kb.
app.use(express.urlencoded({ extended: true, limit: "50kb" })); // extended supports nested forms.
app.use(express.static("public")); //serving our assets like image, css, etc.

// step 8
app.use(cookieParser())

// step 4
// import routes
import healthcheckRouter from "./routes/healthcheck.routes.js";
import userRouter from "./routes/user.routes.js"
import videoRouter from "./routes/video.routes.js";
// step 9
import { errorHandler } from "./middlewares/error.middlewares.js";

// routes

// step 4
// route on which we are serving is /api/.... once anybody hits a request then we are not going to serve the request. healthcheck is going to handle it.
app.use("/api/v1/healthcheck", healthcheckRouter);
// step 9
app.use("/api/v1/users", userRouter)
app.use("/api/v1/videos", videoRouter);

// step 9
app.use(errorHandler); 




// step 1
export { app };
 