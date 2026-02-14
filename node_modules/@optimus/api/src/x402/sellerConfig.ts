import { env } from "../config/env.js";

export type SellerConfig = {
    priceUSDC: number;
    sellerAddress: string;
    resourceId: string;
    chain: string;
};

export function sellerConfig(): SellerConfig {
    return {
        priceUSDC: env.X402_PRICE_USDC,
        sellerAddress: env.X402_SELLER_ADDRESS,
        resourceId: env.X402_RESOURCE_ID,
        chain: env.X402_ACCEPTED_CHAIN
    };
}
