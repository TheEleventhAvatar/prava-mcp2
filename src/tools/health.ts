import type { PravaClient } from "../prava/client.js";

export async function health(client: PravaClient) {
  const result = await client.health();
  return {
    content: [
      {
        type: "text" as const,
        text: JSON.stringify(result, null, 2),
      },
    ],
  };
}