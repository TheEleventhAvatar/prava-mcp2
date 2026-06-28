import { CreatePaymentSchema } from "../schemas/payment.js";
import type { PravaClient } from "../prava/client.js";

export async function createPayment(client: PravaClient, args: unknown) {
  const parsed = CreatePaymentSchema.parse(args);
  const result = await client.createPayment(parsed);
  return {
    content: [
      {
        type: "text" as const,
        text: JSON.stringify(result, null, 2),
      },
    ],
  };
}