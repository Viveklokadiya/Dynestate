import { Router } from "express";
import { getPropertyDetails, listProperties } from "../controllers/propertyController.js";

const router = Router();

router.get("/", listProperties);
router.get("/:id", getPropertyDetails);

export default router;
