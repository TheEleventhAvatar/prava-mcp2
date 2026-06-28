import type { PravaClient } from "../prava/client.js";
export declare function createPayment(client: PravaClient, args: unknown): Promise<{
    content: {
        type: "text";
        text: string;
    }[];
}>;
//# sourceMappingURL=createPayment.d.ts.map