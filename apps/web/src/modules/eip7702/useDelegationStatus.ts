import { useEffect, useState } from "react";
import type { DelegationStatus } from "./types";
const KEY = "eip7702_status";
export function useDelegationStatus() {
    const [status, setStatus] = useState<DelegationStatus>({ delegated: false });
    useEffect(() => { const raw = localStorage.getItem(KEY); if (!raw) return; try { setStatus(JSON.parse(raw)); } catch { } }, []);
    return { status, setStatus };
}
