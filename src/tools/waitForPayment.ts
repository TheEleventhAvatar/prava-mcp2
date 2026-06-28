import { WaitForPaymentSchema } from "../schemas/payment.js";
import type { PravaClient } from "../prava/client.js";
import type { PravaTransaction } from "../types/index.js";

const POLL_INTERVAL_MS = 2_000;
const TERMINAL_STATUSES = new Set([
  "completed",
  "failed",
  "cancelled",
  "expired",
]);

export async function waitForPayment(client: PravaClient, args: unknown) {
  const { session_id, timeout_seconds } = WaitForPaymentSchema.parse(args);
  const deadline = Date.now() + timeout_seconds * 1000;

  while (Date.now() < deadline) {
    const result = await client.getPaymentStatus(session_id);

    if (TERMINAL_STATUSES.has(result.status)) {
      const transaction: PravaTransaction | null =
        result.transactions.length > 0
          ? (result.transactions[result.transactions.length - 1] ?? null)
          : null;

      return {
        content: [
          {
            type: "text" as const,
            text: JSON.stringify(
              {
                status: result.status,
                transaction,
              },
              null,
              2
            ),
          },
        ],
      };
    }

    await sleep(POLL_INTERVAL_MS);
  }

  return {
    content: [
      {
        type: "text" as const,
        text: JSON.stringify(
          {
            status: "timeout",
            transaction: null,
          },
          null,
          2
        ),
      },
    ],
  };
}

function sleep(ms: number): Promise<void> {
  return new Promise((resolve) => setTimeout(resolve, ms));
}