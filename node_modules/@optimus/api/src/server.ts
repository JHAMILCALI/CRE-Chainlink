import express from "express";
import cors from "cors";
import { env } from "./config/env.js";
import { healthRoutes } from "./routes/health.js";
import { x402Routes } from "./routes/x402.js";
import { creRoutes } from "./routes/cre.js";

const app = express();
app.use(cors({
    exposedHeaders: ["payment-required", "payment-signature"]
}));
app.use(express.json({ limit: "1mb" }));

healthRoutes(app);
x402Routes(app);
creRoutes(app);

app.listen(env.PORT, () => console.log(`[api] listening on http://localhost:${env.PORT}`));
