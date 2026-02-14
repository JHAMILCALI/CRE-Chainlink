import { useCallback, useEffect, useState } from "react";
import { fetchRuns } from "./creApiClient";

export function useWorkflowRuns() {
    const [runs, setRuns] = useState<any[]>([]);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);

    const refresh = useCallback(async () => {
        setLoading(true);
        setError(null);
        try {
            setRuns(await fetchRuns());
        } catch (e: any) {
            setError(e?.message ?? "error");
        } finally {
            setLoading(false);
        }
    }, []);

    useEffect(() => { refresh(); }, [refresh]);

    return { runs, loading, error, refresh };
}
