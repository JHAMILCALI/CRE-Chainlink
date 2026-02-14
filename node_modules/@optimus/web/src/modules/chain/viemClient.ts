import { privateKeyToAccount } from "viem/accounts";
import { env } from "../config/env";

function safeKey(k: string) {
    if (!k.startsWith("0x")) return ("0x" + k) as `0x${string}`;
    return k as `0x${string}`;
}

export const signDemoPayment = privateKeyToAccount(safeKey(env.VITE_DEMO_PRIVATE_KEY));
