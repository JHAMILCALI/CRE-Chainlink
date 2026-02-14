import React from "react";

export function Toast(props: { text: string; tone?: "ok" | "warn" | "muted" }) {
    const tone = props.tone ?? "muted";
    const cls = tone === "ok" ? "border-emerald-400/30" : tone === "warn" ? "border-amber-400/30" : "border-zinc-700";
    return <div className={["rounded-2xl border bg-zinc-950/40 px-4 py-3 text-sm text-zinc-200", cls].join(" ")}>{props.text}</div>;
}
