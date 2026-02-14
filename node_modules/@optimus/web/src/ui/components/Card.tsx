import React from "react";

export function Card(props: { title?: string; subtitle?: string; children: React.ReactNode; right?: React.ReactNode }) {
    return (
        <section className="rounded-2xl border border-zinc-800 bg-zinc-900/20 p-5">
            {(props.title || props.subtitle || props.right) && (
                <header className="mb-4 flex items-start justify-between gap-4">
                    <div>
                        {props.title && <div className="text-sm font-semibold">{props.title}</div>}
                        {props.subtitle && <div className="text-xs text-zinc-400">{props.subtitle}</div>}
                    </div>
                    {props.right}
                </header>
            )}
            {props.children}
        </section>
    );
}
