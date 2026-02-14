import { z } from "zod";

const EnvSchema = z.object({
    PORT: z.coerce.number().default(8787),
    X402_PRICE_USDC: z.coerce.number().default(0.1),
    X402_RESOURCE_ID: z.string().default("demo-report"),
    X402_SELLER_ADDRESS: z.string().default("0x0000000000000000000000000000000000000000"),
    X402_ACCEPTED_CHAIN: z.string().default("base-sepolia"),
    CRE_MODE: z.string().default("stub")
});

export const env = EnvSchema.parse(process.env);
