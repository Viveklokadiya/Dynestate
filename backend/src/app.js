import cors from "cors";
import express from "express";
import { config } from "./config/env.js";
import { attachUserContext } from "./middleware/attachUserContext.js";
import { errorHandler } from "./middleware/errorHandler.js";
import apiRoutes from "./routes/index.js";

const app = express();

app.use(
  cors({
    origin: config.frontendOrigin ? config.frontendOrigin.split(",") : true,
    credentials: true
  })
);
app.use(express.json());
app.use(attachUserContext);

app.get("/api/health", (_req, res) => {
  res.json({ status: "ok" });
});

app.use("/api", apiRoutes);
app.use(errorHandler);

export default app;
