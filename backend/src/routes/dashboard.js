import { Router } from "express";
import { requireUserContext } from "../middleware/requireUserContext.js";
import { getSiteVisitsForContact } from "../services/dataverse/siteVisitService.js";
import { getContactByEmail } from "../services/dataverse/contactService.js";

const router = Router();

router.use(requireUserContext);

router.get("/", async (req, res, next) => {
  try {
    const contact = await getContactByEmail(req.user.email);
    const visits = contact ? await getSiteVisitsForContact(contact.id) : [];
    const upcoming = visits.filter((v) => v.category === "upcoming");
    const nextVisit = upcoming.length > 0 ? upcoming[0] : null;

    res.json({
      data: {
        upcomingVisitsCount: upcoming.length,
        nextVisitLabel: nextVisit
          ? new Date(nextVisit.visitDateTime).toLocaleDateString("en-US", { weekday: "short", month: "short", day: "numeric" })
          : null,
        activeDealsCount: 0,
        totalPaidInvoices: 0
      }
    });
  } catch (error) {
    next(error);
  }
});

export default router;
