import { GetSessionSchema } from "../schemas/payment.js";
export async function getSession(client, args) {
    const { session_id } = GetSessionSchema.parse(args);
    const result = await client.getSession(session_id);
    return {
        content: [
            {
                type: "text",
                text: JSON.stringify(result, null, 2),
            },
        ],
    };
}
//# sourceMappingURL=getSession.js.map