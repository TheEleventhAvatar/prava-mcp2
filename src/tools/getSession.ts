import { GetSessionSchema } from "../schemas/payment.js";
import type { PravaClient } from "../prava/client.js";

export async function getSession(client: PravaClient, args: unknown) {
  const { session_id } = GetSessionSchema.parse(args);
  const result = await client.getSession(session_id);
  return {
    content: [
      {
        type: "text" as const,
        text: JSON.stringify(result, null, 2),
      },
    ],
  };
}