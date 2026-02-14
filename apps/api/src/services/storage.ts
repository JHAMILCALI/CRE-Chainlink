type RunStatus = "queued" | "running" | "success" | "failed";

export type WorkflowRun = {
    id: string;
    createdAt: number;
    status: RunStatus;
    title: string;
    logs: string[];
};

const runs: WorkflowRun[] = [];

export function createRun(title: string): WorkflowRun {
    const run: WorkflowRun = {
        id: Math.random().toString(16).slice(2) + Math.random().toString(16).slice(2),
        createdAt: Date.now(),
        status: "queued",
        title,
        logs: ["Run created"]
    };
    runs.unshift(run);
    return run;
}

export function updateRun(id: string, patch: Partial<WorkflowRun>) {
    const r = runs.find(x => x.id === id);
    if (!r) return;
    Object.assign(r, patch);
}

export function appendLog(id: string, line: string) {
    const r = runs.find(x => x.id === id);
    if (!r) return;
    r.logs.push(line);
}

export function listRuns(): WorkflowRun[] {
    return runs.slice(0, 50);
}

export function getRun(id: string): WorkflowRun | undefined {
    return runs.find(x => x.id === id);
}
