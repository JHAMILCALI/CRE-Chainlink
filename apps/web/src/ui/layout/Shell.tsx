import React from "react";
import { TopBar } from "./TopBar";
import { SideNav } from "./SideNav";
import type { RouteKey } from "../../App";

export function Shell(props: { title: string; subtitle: string; route: RouteKey; onRoute: (r: RouteKey) => void; children: React.ReactNode; }) {
    return (
        <div className="min-h-screen">
            <TopBar title={props.title} subtitle={props.subtitle} />
            <div className="mx-auto max-w-6xl px-4 py-6">
                <div className="grid grid-cols-1 gap-6 md:grid-cols-[220px_1fr]">
                    <SideNav route={props.route} onRoute={props.onRoute} />
                    <main className="min-h-[70vh]">{props.children}</main>
                </div>
            </div>
            <footer className="mx-auto max-w-6xl px-4 pb-10 text-xs text-zinc-500">Built for hackathon demos • minimal, readable, fast</footer>
        </div>
    );
}
