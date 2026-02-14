import type { SellerConfig } from "./sellerConfig.js";

export function buildPaymentRequiredHeader(cfg: SellerConfig): string {
    const payload = {
        version: "0.1",
        resourceId: cfg.resourceId,
        chain: cfg.chain,
        seller: cfg.sellerAddress,
        price: { currency: "USDC", amount: cfg.priceUSDC },
        expiresAt: Date.now() + 5 * 60_000
    };
    return Buffer.from(JSON.stringify(payload), "utf8").toString("base64");
}
