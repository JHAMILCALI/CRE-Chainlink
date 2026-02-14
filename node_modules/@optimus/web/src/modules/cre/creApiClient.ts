import { env } from "../config/env";

export async function fetchRuns() {
    const url = env.VITE_API_BASE_URL.replace(/\/$/, "") + "/cre/runs";
    const res = await fetch(url);
    const data = await res.json().catch(() => ({}));
    if (!res.ok) throw new Error(data?.error ?? "Failed to fetch runs");
    return data.runs as any[];
}
