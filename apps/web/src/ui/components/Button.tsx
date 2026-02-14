import React from "react";

export function Button(props: React.ButtonHTMLAttributes<HTMLButtonElement> & { variant?: "primary" | "ghost" }) {
    const v = props.variant ?? "primary";
    const base = "inline-flex items-center justify-center rounded-xl px-4 py-2 text-sm font-medium transition disabled:opacity-50";
    const cls = v === "primary" ? "bg-zinc-100 text-zinc-950 hover:bg-white" : "border border-zinc-800 bg-transparent text-zinc-100 hover:bg-zinc-800/40";
    return <button {...props} className={[base, cls, props.className ?? ""].join(" ")} />;
}
