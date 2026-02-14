import type { DelegationStatus } from "./types";
const KEY = "eip7702_status";
export async function revokeDelegation(): Promise<DelegationStatus> {
    const status: DelegationStatus = { delegated: false, updatedAt: Date.now() };
    localStorage.setItem(KEY, JSON.stringify(status));
    return status;
}
