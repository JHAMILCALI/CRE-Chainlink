import type { Router } from "express";
import { PAYMENT_REQUIRED_HEADER, PAYMENT_SIGNATURE_HEADER } from "../config/constants.js";
import { sellerConfig } from "../x402/sellerConfig.js";
import { buildPaymentRequiredHeader } from "../x402/buildPaymentRequiredHeader.js";
import { verifyAndSettle } from "../x402/verifyAndSettle.js";
import { appendLog, createRun, updateRun } from "../services/storage.js";

export function x402Routes(r: Router) {
    r.get("/x402/resource", (req, res) => {
        const cfg = sellerConfig();
        const paymentSig = req.header(PAYMENT_SIGNATURE_HEADER) ?? undefined;
        const verification = verifyAndSettle(cfg, paymentSig);

        if (!verification.ok) {
            res.status(402);
            res.setHeader(PAYMENT_REQUIRED_HEADER, buildPaymentRequiredHeader(cfg));
            return res.json({ ok: false, error: "PAYMENT_REQUIRED", reason: verification.reason });
        }

        const run = createRun("x402 paid request -> simulate CRE pipeline");
        updateRun(run.id, { status: "running" });
        appendLog(run.id, `payer=${verification.payer}`);
        appendLog(run.id, "simulate: resolve -> settle -> success");
        updateRun(run.id, { status: "success" });

        return res.json({
            ok: true,
            resourceId: cfg.resourceId,
            payer: verification.payer,
            report: { title: "Demo Fintech Risk Report", score: 82, notes: ["Payment verified (demo)", "CRE pipeline simulated", "Minimal UI ready"] }
        });
    });
}
