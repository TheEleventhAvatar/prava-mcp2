export interface PravaSession {
    session_id: string;
    payment_url: string;
    expires_at: string;
    order_id: string;
}
export interface PaymentResult {
    status: "pending" | "completed" | "failed" | "cancelled" | "expired";
    transactions: PravaTransaction[];
}
export interface PravaTransaction {
    transaction_id: string;
    amount: string;
    currency: string;
    status: string;
    created_at: string;
}
export interface SessionDetails {
    session_id: string;
    order_id: string;
    amount: string;
    currency: string;
    description: string;
    status: string;
    payment_url: string;
    expires_at: string;
    created_at: string;
    merchant: {
        name: string;
        url: string;
        country: string;
    };
    user_id: string;
    user_email: string;
}
export interface CreatePaymentRequest {
    user_id: string;
    user_email: string;
    amount: string;
    currency: string;
    description: string;
    merchant: {
        name: string;
        url: string;
        country: string;
    };
}
export interface WaitForPaymentResult {
    status: "completed" | "failed" | "cancelled" | "expired" | "timeout";
    transaction: PravaTransaction | null;
}
export interface HealthStatus {
    healthy: boolean;
}
export interface ListCurrenciesResult {
    currencies: string[];
}
//# sourceMappingURL=index.d.ts.map