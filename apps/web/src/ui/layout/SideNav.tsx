import React from "react";
import type { RouteKey } from "../../App";

const items: { key: RouteKey; label: string; hint: string }[] = [
    { key: "dashboard", label: "Dashboard", hint: "Overview" },
    { key: "payments", label: "Payments x402", hint: "402 -> sign -> retry" },
    { key: "cre", label: "CRE Monitor", hint: "runs & logs" },
    { key: "eip7702", label: "Account 7702", hint: "delegate/revoke (stub)" },
    { key: "settings", label: "Settings", hint: "env + debug" }
];

export function SideNav(props: { route: RouteKey; onRoute: (r: RouteKey) => void }) {
    return (
        <nav className="rounded-2xl border border-zinc-800 bg-zinc-900/20 p-3">
            <div className="mb-2 px-2 text-xs font-semibold text-zinc-400">MODULES</div>
            <div className="space-y-1">
                {items.map(it => {
                    const active = it.key === props.route;
                    return (
                        <button key={it.key} onClick={() => props.onRoute(it.key)}
                            className={["w-full rounded-xl px-3 py-2 text-left transition", active ? "bg-zinc-100 text-zinc-950" : "hover:bg-zinc-800/40 text-zinc-100"].join(" ")}>
                            <div className="text-sm font-medium">{it.label}</div>
                            <div className={active ? "text-xs text-zinc-700" : "text-xs text-zinc-400"}>{it.hint}</div>
                        </button>
                    );
                })}
            </div>
        </nav>
    );
}
