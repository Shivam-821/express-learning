// Each of the model get a controller
// and each controller gets it's route

// step 4
import { Router } from "express";

import { healthcheck } from "../controllers/healthcheck.controller.js";

const router = Router();


router.route("/").get(healthcheck);

export default router;
