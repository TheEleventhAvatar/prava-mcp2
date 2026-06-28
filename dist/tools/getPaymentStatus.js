import { GetPaymentStatusSchema } from "../schemas/payment.js";
export async function getPaymentStatus(client, args) {
    const { session_id } = GetPaymentStatusSchema.parse(args);
    const result = await client.getPaymentStatus(session_id);
    return {
        content: [
            {
                type: "text",
                text: JSON.stringify(result, null, 2),
            },
        ],
    };
}
//# sourceMappingURL=getPaymentStatus.js.map