import { CreatePaymentSchema } from "../schemas/payment.js";
export async function createPayment(client, args) {
    const parsed = CreatePaymentSchema.parse(args);
    const result = await client.createPayment(parsed);
    return {
        content: [
            {
                type: "text",
                text: JSON.stringify(result, null, 2),
            },
        ],
    };
}
//# sourceMappingURL=createPayment.js.map