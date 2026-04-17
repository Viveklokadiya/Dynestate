import { Router } from "express";
import {
  cancelMySiteVisit,
  createMySiteVisit,
  listMySiteVisits,
  rescheduleMySiteVisit
} from "../controllers/siteVisitController.js";
import { requireUserContext } from "../middleware/requireUserContext.js";

const router = Router();

router.use(requireUserContext);
router.get("/", listMySiteVisits);
router.post("/", createMySiteVisit);
router.patch("/:id/cancel", cancelMySiteVisit);
router.patch("/:id/reschedule", rescheduleMySiteVisit);

export default router;
