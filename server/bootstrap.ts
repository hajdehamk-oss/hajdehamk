import { config } from "dotenv";

config({ path: ".env.development.local" });
import("./index.js").catch((error) => {
  console.error("Server startup failed:", error);
  process.exitCode = 1;
});
