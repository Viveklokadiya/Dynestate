import { Router } from "express";

const router = Router();

// Stub route — deals (dyn_opportunities or similar) not yet wired to Dataverse.
// Returns an empty shape so the frontend renders correctly.
router.get("/", (_req, res) => {
  res.json({
    data: {
      activeDeals: [],
      historicalDeals: [],
      portfolioHealth: {
        projectedRoi: null,
        targetYieldPercent: 0
      }
    }
  });
});

export default router;
