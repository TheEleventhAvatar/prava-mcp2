import type { PravaClient } from "../prava/client.js";
export declare function health(client: PravaClient): Promise<{
    content: {
        type: "text";
        text: string;
    }[];
}>;
//# sourceMappingURL=health.d.ts.map