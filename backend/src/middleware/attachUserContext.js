import { config } from "../config/env.js";

export function attachUserContext(req, _res, next) {
  if (req.user?.email) {
    next();
    return;
  }

  const headerEmail = req.headers["x-user-email"];
  const email = typeof headerEmail === "string" && headerEmail.trim() ? headerEmail.trim() : config.devUserEmail;

  if (email) {
    req.user = {
      ...(req.user || {}),
      email
    };
  }

  next();
}