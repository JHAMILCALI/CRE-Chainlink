import React from "react";
import { Card } from "../ui/components/Card";
import { Badge } from "../ui/components/Badge";
import { useChain } from "../modules/chain/useChain";
import { useDelegationStatus } from "../modules/eip7702/useDelegationStatus";

export function Dashboard() {
    const { payerAddress } = useChain();
    const { status } = useDelegationStatus();

    return (
        <div className="space-y-6">
            <Card title="System Status" subtitle="Quick overview" right={<Badge tone="ok">ready</Badge>}>
                <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                    <div className="rounded-xl border border-zinc-800 bg-zinc-950/40 p-4">
                        <div className="text-xs text-zinc-400">Demo Wallet</div>
                        <div className="mt-1 break-all text-sm">{payerAddress}</div>
                    </div>
                    <div className="rounded-xl border border-zinc-800 bg-zinc-950/40 p-4">
                        <div className="text-xs text-zinc-400">EIP-7702 Delegation</div>
                        <div className="mt-1 text-sm">{status.delegated ? `Delegated → ${status.delegateTo}` : "Not delegated"}</div>
                    </div>
                </div>
            </Card>
        </div>
    );
}
