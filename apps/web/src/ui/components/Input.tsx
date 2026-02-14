import React from "react";

export function Input(props: React.InputHTMLAttributes<HTMLInputElement>) {
    return (
        <input {...props}
            className={[
                "w-full rounded-xl border border-zinc-800 bg-zinc-950 px-3 py-2 text-sm text-zinc-100 outline-none",
                "focus:border-zinc-600",
                props.className ?? ""
            ].join(" ")}
        />
    );
}
