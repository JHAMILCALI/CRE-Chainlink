import type { Router } from "express";

export function healthRoutes(r: Router) {
    r.get("/health", (_req, res) => {
        res.json({ ok: true, service: "optimus-api", ts: Date.now() });
    });
}
