import { z } from "zod";
import type { SellerConfig } from "./sellerConfig.js";

const PaymentSigSchema = z.object({
    resourceId: z.string(),
    payer: z.string(),
    signature: z.string(),
    ts: z.number()
});

export function verifyAndSettle(cfg: SellerConfig, paymentSignatureHeader: string | undefined): { ok: true; payer: string } | { ok: false; reason: string } {
    if (!paymentSignatureHeader) return { ok: false, reason: "Missing payment-signature header" };

    let decoded: unknown;
    try {
        decoded = JSON.parse(Buffer.from(paymentSignatureHeader, "base64").toString("utf8"));
    } catch {
        return { ok: false, reason: "Invalid payment-signature (base64 json expected)" };
    }

    const parsed = PaymentSigSchema.safeParse(decoded);
    if (!parsed.success) return { ok: false, reason: "Invalid payment-signature payload" };

    const pay = parsed.data;
    if (pay.resourceId !== cfg.resourceId) return { ok: false, reason: "Wrong resourceId" };
    if (Date.now() - pay.ts > 10 * 60_000) return { ok: false, reason: "Payment signature expired" };

    return { ok: true, payer: pay.payer };
}
