import { useCallback, useState } from "react";
import { paidFetch } from "./x402Client";

export function usePaidRequest() {
    const [loading, setLoading] = useState(false);
    const [result, setResult] = useState<any>(null);
    const [error, setError] = useState<any>(null);

    const run = useCallback(async () => {
        setLoading(true);
        setError(null);
        setResult(null);
        try {
            const r = await paidFetch("/x402/resource");
            if (!r.ok) setError(r);
            else setResult(r.data);
        } finally {
            setLoading(false);
        }
    }, []);

    return { loading, result, error, run };
}
