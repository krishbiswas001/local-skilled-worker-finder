import { Router } from "express";
import AUTH_ROUTER from "./auth.js";

const HANDLERS = Router();

HANDLERS.use("/auth", AUTH_ROUTER);

export default HANDLERS;
