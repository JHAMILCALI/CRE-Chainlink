import React, { useState } from "react";
import { Card } from "../ui/components/Card";
import { Button } from "../ui/components/Button";
import { Input } from "../ui/components/Input";
import { Toast } from "../ui/components/Toast";
import { useDelegationStatus } from "../modules/eip7702/useDelegationStatus";
import { delegateAccount } from "../modules/eip7702/delegateAccount";
import { revokeDelegation } from "../modules/eip7702/revokeDelegation";

export function Account7702() {
    const { status, setStatus } = useDelegationStatus();
    const [delegateTo, setDelegateTo] = useState(status.delegateTo ?? "0x0000000000000000000000000000000000000000");
    const [msg, setMsg] = useState("");

    async function onDelegate() { setStatus(await delegateAccount(delegateTo)); setMsg("Delegation saved (stub)."); }
    async function onRevoke() { setStatus(await revokeDelegation()); setMsg("Delegation revoked (stub)."); }

    return (
        <div className="space-y-6">
            <Card title="EIP-7702 (stub UI)" subtitle="Replace with real authorization flow"
                right={<div className="flex gap-2"><Button variant="ghost" onClick={onRevoke}>Revoke</Button><Button onClick={onDelegate}>Delegate</Button></div>}>
                <div className="space-y-3">
                    <div className="text-sm text-zinc-300">Current: {status.delegated ? `Delegated → ${status.delegateTo}` : "Not delegated"}</div>
                    <div>
                        <div className="mb-1 text-xs text-zinc-400">Delegate To</div>
                        <Input value={delegateTo} onChange={e => setDelegateTo(e.target.value)} />
                    </div>
                    {msg && <Toast tone="muted" text={msg} />}
                </div>
            </Card>
        </div>
    );
}
