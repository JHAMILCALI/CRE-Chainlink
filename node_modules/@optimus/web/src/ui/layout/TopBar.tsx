import React from "react";

export function TopBar(props: { title: string; subtitle: string }) {
    return (
        <header className="sticky top-0 z-10 border-b border-zinc-800 bg-zinc-950/80 backdrop-blur">
            <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-4">
                <div>
                    <div className="text-base font-semibold">{props.title}</div>
                    <div className="text-xs text-zinc-400">{props.subtitle}</div>
                </div>
                <div className="text-xs text-zinc-400"><span className="rounded-full border border-zinc-800 px-3 py-1">demo</span></div>
            </div>
        </header>
    );
}
