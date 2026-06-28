import { z } from "zod";
export declare const CreatePaymentSchema: z.ZodObject<{
    user_id: z.ZodString;
    user_email: z.ZodString;
    amount: z.ZodString;
    currency: z.ZodString;
    description: z.ZodString;
    merchant: z.ZodObject<{
        name: z.ZodString;
        url: z.ZodString;
        country: z.ZodString;
    }, z.core.$strip>;
}, z.core.$strip>;
export declare const GetPaymentStatusSchema: z.ZodObject<{
    session_id: z.ZodString;
}, z.core.$strip>;
export declare const WaitForPaymentSchema: z.ZodObject<{
    session_id: z.ZodString;
    timeout_seconds: z.ZodDefault<z.ZodNumber>;
}, z.core.$strip>;
export declare const GetSessionSchema: z.ZodObject<{
    session_id: z.ZodString;
}, z.core.$strip>;
//# sourceMappingURL=payment.d.ts.map