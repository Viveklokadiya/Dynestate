import { Router } from "express";
import authRoutes from "./auth.js";
import contactsRoutes from "./contacts.js";
import dashboardRoutes from "./dashboard.js";
import dealsRoutes from "./deals.js";
import invoicesRoutes from "./invoices.js";
import profileRoutes from "./profile.js";
import propertyRoutes from "./properties.js";
import siteVisitRoutes from "./siteVisits.js";

const router = Router();

// Public — no user context required
router.use("/auth", authRoutes);

// Protected — require x-user-email header (enforced per-route via requireUserContext)
router.use("/contacts", contactsRoutes);
router.use("/dashboard", dashboardRoutes);
router.use("/deals", dealsRoutes);
router.use("/invoices", invoicesRoutes);
router.use("/profile", profileRoutes);
router.use("/properties", propertyRoutes);
router.use("/my-site-visits", siteVisitRoutes);

export default router;
