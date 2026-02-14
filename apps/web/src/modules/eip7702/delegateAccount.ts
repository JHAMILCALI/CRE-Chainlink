import type { DelegationStatus } from "./types";
const KEY = "eip7702_status";
export async function delegateAccount(delegateTo: string): Promise<DelegationStatus> {
    const status: DelegationStatus = { delegated: true, delegateTo, updatedAt: Date.now() };
    localStorage.setItem(KEY, JSON.stringify(status));
    return status;
}
