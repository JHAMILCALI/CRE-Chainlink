import { useMemo } from "react";
import { signDemoPayment } from "./viemClient";

export function useChain() {
    return useMemo(() => ({ payerAddress: signDemoPayment.address }), []);
}
