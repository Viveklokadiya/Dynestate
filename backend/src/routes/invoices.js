import { Router } from "express";
import { requireUserContext } from "../middleware/requireUserContext.js";
import { getContactByEmail } from "../services/dataverse/contactService.js";
import {
  getDealSchemaAssumptions,
  getDealsForContact,
  getInvoiceForContactDeal
} from "../services/dataverse/dealService.js";

const router = Router();

router.use(requireUserContext);

router.get("/", async (req, res, next) => {
  try {
    const contact = await getContactByEmail(req.user.email);
    const invoiceData = await getDealsForContact(contact.id);

    res.json({
      data: invoiceData,
      meta: {
        source: "dyn_deal",
        schemaAssumptions: getDealSchemaAssumptions()
      }
    });
  } catch (error) {
    next(error);
  }
});

router.get("/:dealId", async (req, res, next) => {
  try {
    const contact = await getContactByEmail(req.user.email);
    const invoice = await getInvoiceForContactDeal(contact.id, req.params.dealId, contact.email);

    res.json({
      data: invoice,
      meta: {
        source: "dyn_deal",
        schemaAssumptions: getDealSchemaAssumptions()
      }
    });
  } catch (error) {
    next(error);
  }
});

export default router;
