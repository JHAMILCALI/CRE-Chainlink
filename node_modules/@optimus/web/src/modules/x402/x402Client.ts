import { env } from "../config/env";
import { PAYMENT_REQUIRED_HEADER, PAYMENT_SIGNATURE_HEADER } from "../config/constants";
import { parsePaymentRequiredHeader, type PaymentRequired } from "./parsePaymentRequired";
import { signDemoPayment } from "../chain/viemClient";

type PaidFetchResult =
    | { ok: true; data: any; payment?: { payer: string } }
    | { ok: false; error: string; details?: any };

export async function paidFetch(path: string): Promise<PaidFetchResult> {
    const url = env.VITE_API_BASE_URL.replace(/\/$/, "") + path;

    const res1 = await fetch(url);
    if (res1.status !== 402) {
        const data = await res1.json().catch(() => ({}));
        return res1.ok ? { ok: true, data } : { ok: false, error: "HTTP_ERROR", details: data };
    }

    const pr = res1.headers.get(PAYMENT_REQUIRED_HEADER);
    if (!pr) return { ok: false, error: "MISSING_PAYMENT_REQUIRED_HEADER" };

    const required: PaymentRequired = parsePaymentRequiredHeader(pr);

    const payer = signDemoPayment.address;
    const message = `x402-pay:${required.resourceId}:${required.price.currency}:${required.price.amount}:${required.expiresAt}`;
    const signature = await signDemoPayment.signMessage({ message });

    const paymentPayload = { resourceId: required.resourceId, payer, signature, ts: Date.now() };
    const paymentSignatureHeader = btoa(JSON.stringify(paymentPayload));

    const res2 = await fetch(url, { headers: { [PAYMENT_SIGNATURE_HEADER]: paymentSignatureHeader } });
    const data2 = await res2.json().catch(() => ({}));
    if (!res2.ok) return { ok: false, error: "PAYMENT_FAILED", details: data2 };

    return { ok: true, data: data2, payment: { payer } };
}
