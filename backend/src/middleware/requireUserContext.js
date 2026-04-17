import { HttpError } from "../utils/httpError.js";

export function requireUserContext(req, _res, next) {
  if (!req.user?.email) {
    next(new HttpError(401, "Authenticated user email is required."));
    return;
  }

  next();
}
