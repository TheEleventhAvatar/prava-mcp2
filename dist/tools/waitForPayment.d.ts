import type { PravaClient } from "../prava/client.js";
export declare function waitForPayment(client: PravaClient, args: unknown): Promise<{
    content: {
        type: "text";
        text: string;
    }[];
}>;
//# sourceMappingURL=waitForPayment.d.ts.map