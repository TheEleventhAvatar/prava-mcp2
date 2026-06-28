import { WaitForPaymentSchema } from "../schemas/payment.js";
const POLL_INTERVAL_MS = 2_000;
const TERMINAL_STATUSES = new Set([
    "completed",
    "failed",
    "cancelled",
    "expired",
]);
export async function waitForPayment(client, args) {
    const { session_id, timeout_seconds } = WaitForPaymentSchema.parse(args);
    const deadline = Date.now() + timeout_seconds * 1000;
    while (Date.now() < deadline) {
        const result = await client.getPaymentStatus(session_id);
        if (TERMINAL_STATUSES.has(result.status)) {
            const transaction = result.transactions.length > 0
                ? (result.transactions[result.transactions.length - 1] ?? null)
                : null;
            return {
                content: [
                    {
                        type: "text",
                        text: JSON.stringify({
                            status: result.status,
                            transaction,
                        }, null, 2),
                    },
                ],
            };
        }
        await sleep(POLL_INTERVAL_MS);
    }
    return {
        content: [
            {
                type: "text",
                text: JSON.stringify({
                    status: "timeout",
                    transaction: null,
                }, null, 2),
            },
        ],
    };
}
function sleep(ms) {
    return new Promise((resolve) => setTimeout(resolve, ms));
}
//# sourceMappingURL=waitForPayment.js.map