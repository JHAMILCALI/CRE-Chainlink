import type { Router } from "express";
import { getRun, listRuns } from "../services/storage.js";

export function creRoutes(r: Router) {
    r.get("/cre/runs", (_req, res) => res.json({ ok: true, runs: listRuns() }));
    r.get("/cre/runs/:id", (req, res) => {
        const run = getRun(req.params.id);
        if (!run) return res.status(404).json({ ok: false, error: "NOT_FOUND" });
        res.json({ ok: true, run });
    });
}
