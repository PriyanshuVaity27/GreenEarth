import express from "express";
import { testRouteHandler } from "../controllers/testController.js";

const router = express.Router();

router.get("/", testRouteHandler);

export default router;
