import { GetPaymentStatusSchema } from "../schemas/payment.js";
import type { PravaClient } from "../prava/client.js";

export async function getPaymentStatus(client: PravaClient, args: unknown) {
  const { session_id } = GetPaymentStatusSchema.parse(args);
  const result = await client.getPaymentStatus(session_id);
  return {
    content: [
      {
        type: "text" as const,
        text: JSON.stringify(result, null, 2),
      },
    ],
  };
}