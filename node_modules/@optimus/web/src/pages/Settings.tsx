import React from "react";
import { Card } from "../ui/components/Card";
import { Badge } from "../ui/components/Badge";
import { env } from "../modules/config/env";

export function Settings() {
    return (
        <div className="space-y-6">
            <Card title="Settings" subtitle="Environment values" right={<Badge>local</Badge>}>
                <div className="space-y-2 text-sm text-zinc-200">
                    <div><span className="text-zinc-400">API:</span> {env.VITE_API_BASE_URL}</div>
                    <div><span className="text-zinc-400">Demo Private Key:</span> {env.VITE_DEMO_PRIVATE_KEY.slice(0, 12)}…</div>
                </div>
            </Card>
        </div>
    );
}
