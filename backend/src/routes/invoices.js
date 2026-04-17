import { Router } from "express";

const router = Router();

// Stub route — invoices (dyn_invoices or similar) not yet wired to Dataverse.
// Returns an empty shape so the frontend renders correctly.
router.get("/", (_req, res) => {
  res.json({
    data: {
      summary: {
        totalOutstanding: 0,
        totalPaidYTD: 0,
        pendingApproval: 0,
        overdueAmount: 0
      },
      invoices: [],
      total: 0
    }
  });
});

export default router;
