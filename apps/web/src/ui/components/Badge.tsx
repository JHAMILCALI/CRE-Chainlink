import React from "react";

export function Badge(props: { children: React.ReactNode; tone?: "ok" | "warn" | "muted" }) {
    const tone = props.tone ?? "muted";
    const cls = tone === "ok" ? "border-emerald-400/30 text-emerald-300" : tone === "warn" ? "border-amber-400/30 text-amber-300" : "border-zinc-700 text-zinc-300";
    return <span className={["inline-flex items-center rounded-full border px-3 py-1 text-xs", cls].join(" ")}>{props.children}</span>;
}
