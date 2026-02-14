import React, { useMemo, useState } from "react";
import { Shell } from "./ui/layout/Shell";
import { Dashboard } from "./pages/Dashboard";
import { PaymentsX402 } from "./pages/PaymentsX402";
import { CREMonitor } from "./pages/CREMonitor";
import { Account7702 } from "./pages/Account7702";
import { Settings } from "./pages/Settings";

export type RouteKey = "dashboard" | "payments" | "cre" | "eip7702" | "settings";

export function App() {
    const [route, setRoute] = useState<RouteKey>("dashboard");

    const page = useMemo(() => {
        if (route === "dashboard") return <Dashboard />;
        if (route === "payments") return <PaymentsX402 />;
        if (route === "cre") return <CREMonitor />;
        if (route === "eip7702") return <Account7702 />;
        return <Settings />;
    }, [route]);

    return (
        <Shell
            route={route}
            onRoute={setRoute}
            title="OPTIMUS CRE Demo"
            subtitle="Minimal UI • x402 flow • CRE monitor (stub) • EIP-7702 (stub)"
        >
            {page}
        </Shell>
    );
}
