import bcrypt from "bcryptjs";
import { Router } from "express";
import {
  createContactWithPassword,
  getContactForAuth
} from "../services/dataverse/contactService.js";
import { HttpError } from "../utils/httpError.js";

const router = Router();

const BCRYPT_ROUNDS = 12;

// ─── POST /api/auth/login ────────────────────────────────────────────────────
router.post("/login", async (req, res, next) => {
  try {
    const { email, password } = req.body ?? {};

    if (!email || !password) {
      throw new HttpError(400, "Email and password are required.");
    }

    const contact = await getContactForAuth(email.trim().toLowerCase());

    // Return the same message for both "not found" and "wrong password"
    // to avoid user enumeration.
    const INVALID_MSG = "Invalid email or password.";

    if (!contact) {
      throw new HttpError(401, INVALID_MSG);
    }

    if (!contact.passHash) {
      // Contact exists but has never set a password (e.g. imported record).
      throw new HttpError(401, INVALID_MSG);
    }

    const valid = await bcrypt.compare(password, contact.passHash);
    if (!valid) {
      throw new HttpError(401, INVALID_MSG);
    }

    res.json({
      email: contact.email,
      fullName: contact.fullName
    });
  } catch (err) {
    next(err);
  }
});

// ─── POST /api/auth/register ─────────────────────────────────────────────────
router.post("/register", async (req, res, next) => {
  try {
    const { fullName, email, password } = req.body ?? {};

    if (!fullName?.trim() || !email?.trim() || !password) {
      throw new HttpError(400, "Full name, email, and password are required.");
    }

    if (password.length < 8) {
      throw new HttpError(400, "Password must be at least 8 characters.");
    }

    const normalizedEmail = email.trim().toLowerCase();

    // Reject if a contact with this email already exists.
    const existing = await getContactForAuth(normalizedEmail);
    if (existing) {
      throw new HttpError(409, "An account with this email already exists.");
    }

    const passHash = await bcrypt.hash(password, BCRYPT_ROUNDS);
    await createContactWithPassword(fullName.trim(), normalizedEmail, passHash);

    res.status(201).json({
      message: "Account created successfully. You can now log in."
    });
  } catch (err) {
    next(err);
  }
});

export default router;
