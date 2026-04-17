import { Router } from "express";
import { getAllContacts } from "../services/dataverse/contactService.js";
import { requireUserContext } from "../middleware/requireUserContext.js";
import { asyncHandler } from "../utils/asyncHandler.js";

const router = Router();

router.get("/", requireUserContext, asyncHandler(async (_req, res) => {
  const contacts = await getAllContacts();
  res.json({ data: contacts });
}));

export default router;
