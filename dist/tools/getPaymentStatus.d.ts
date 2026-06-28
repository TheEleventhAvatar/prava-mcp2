import type { PravaClient } from "../prava/client.js";
export declare function getPaymentStatus(client: PravaClient, args: unknown): Promise<{
    content: {
        type: "text";
        text: string;
    }[];
}>;
//# sourceMappingURL=getPaymentStatus.d.ts.map