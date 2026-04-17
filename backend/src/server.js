import app from "./app.js";
import { config } from "./config/env.js";

app.listen(config.port, () => {
  console.log(`Dyna Estate backend listening on port ${config.port}`);
});