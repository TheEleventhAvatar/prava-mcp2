import { z } from "zod";
export const CreatePaymentSchema = z.object({
    user_id: z.string().min(1),
    user_email: z.string().email(),
    amount: z.string().regex(/^\d+(\.\d{1,2})?$/),
    currency: z.string().length(3).toUpperCase(),
    description: z.string(),
    merchant: z.object({
        name: z.string().min(1),
        url: z.string().url(),
        country: z.string().length(2).toUpperCase(),
    }),
});
export const GetPaymentStatusSchema = z.object({
    session_id: z.string().min(1),
});
export const WaitForPaymentSchema = z.object({
    session_id: z.string().min(1),
    timeout_seconds: z.number().int().positive().default(300),
});
export const GetSessionSchema = z.object({
    session_id: z.string().min(1),
});
//# sourceMappingURL=payment.js.map