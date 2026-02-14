import React from "react";
import { Card } from "../ui/components/Card";
import { Button } from "../ui/components/Button";
import { Toast } from "../ui/components/Toast";
import { usePaidRequest } from "../modules/x402/usePaidRequest";

export function PaymentsX402() {
    const { loading, result, error, run } = usePaidRequest();
    return (
        <div className="space-y-6">
            <Card title="Payments x402" subtitle="API returns 402 first, then client signs PAYMENT-SIGNATURE and retries."
                right={<Button onClick={run} disabled={loading}>{loading ? "Loading..." : "Fetch protected resource"}</Button>}>
                <div className="space-y-3">
                    {error && <Toast tone="warn" text={`Error: ${error.error || "unknown"} ${error.details ? JSON.stringify(error.details) : ""}`} />}
                    {result && <Toast tone="ok" text={`Success: ${JSON.stringify(result)}`} />}
                </div>
            </Card>
        </div>
    );
}
