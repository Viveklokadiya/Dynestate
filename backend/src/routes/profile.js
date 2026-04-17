import { Router } from "express";
import { getContactByEmail } from "../services/dataverse/contactService.js";
import { requireUserContext } from "../middleware/requireUserContext.js";
import { asyncHandler } from "../utils/asyncHandler.js";

const router = Router();

router.get("/", requireUserContext, asyncHandler(async (req, res) => {
  const profile = await getContactByEmail(req.user.email);
  res.json(profile);
}));

export default router;
