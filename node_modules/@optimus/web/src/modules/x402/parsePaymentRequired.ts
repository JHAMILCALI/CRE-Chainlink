import { z } from "zod";

const PaymentRequiredSchema = z.object({
    version: z.string(),
    resourceId: z.string(),
    chain: z.string(),
    seller: z.string(),
    price: z.object({ currency: z.string(), amount: z.number() }),
    expiresAt: z.number()
});

export type PaymentRequired = z.infer<typeof PaymentRequiredSchema>;

export function parsePaymentRequiredHeader(b64: string): PaymentRequired {
    const raw = JSON.parse(atob(b64));
    return PaymentRequiredSchema.parse(raw);
}
