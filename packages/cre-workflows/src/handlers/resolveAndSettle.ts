export type ResolveInput = { marketId: string; promptHash: string; requester: string; };
export type ResolveOutput = { outcome: number; evidenceURI: string; };

export async function resolveAndSettle(_input: ResolveInput): Promise<ResolveOutput> {
    return { outcome: 1, evidenceURI: "ipfs://demo-evidence" };
}
