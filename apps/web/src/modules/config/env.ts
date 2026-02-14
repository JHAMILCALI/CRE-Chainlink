import { z } from "zod";

const EnvSchema = z.object({
    VITE_API_BASE_URL: z.string().default("http://localhost:8787"),
    VITE_DEMO_PRIVATE_KEY: z.string().default("0xac0974bec39a17e36ba4a6b4d238ff944bacb478cbed5efcae784d7bf4f2ff80")
});

export const env = EnvSchema.parse(import.meta.env);
