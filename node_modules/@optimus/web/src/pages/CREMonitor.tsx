import React from "react";
import { Card } from "../ui/components/Card";
import { Button } from "../ui/components/Button";
import { Badge } from "../ui/components/Badge";
import { useWorkflowRuns } from "../modules/cre/useWorkflowRuns";

export function CREMonitor() {
    const { runs, loading, error, refresh } = useWorkflowRuns();
    return (
        <div className="space-y-6">
            <Card title="CRE Monitor (stub)" subtitle="Runs stored in the API (created after x402 payment)."
                right={<Button variant="ghost" onClick={refresh} disabled={loading}>{loading ? "Refreshing..." : "Refresh"}</Button>}>
                {error && <div className="text-sm text-amber-300">Error: {error}</div>}
                <div className="mt-4 space-y-3">
                    {runs.length === 0 && <div className="text-sm text-zinc-400">No runs yet. Trigger x402 payment first.</div>}
                    {runs.map(r => (
                        <div key={r.id} className="rounded-xl border border-zinc-800 bg-zinc-950/40 p-4">
                            <div className="flex items-center justify-between gap-3">
                                <div>
                                    <div className="text-sm font-semibold">{r.title}</div>
                                    <div className="text-xs text-zinc-400">{new Date(r.createdAt).toLocaleString()}</div>
                                </div>
                                <Badge tone={r.status === "success" ? "ok" : r.status === "failed" ? "warn" : "muted"}>{r.status}</Badge>
                            </div>
                            <div className="mt-3 space-y-1">
                                {r.logs?.slice(-6).map((l: string, i: number) => (<div key={i} className="text-xs text-zinc-300">• {l}</div>))}
                            </div>
                        </div>
                    ))}
                </div>
            </Card>
        </div>
    );
}
