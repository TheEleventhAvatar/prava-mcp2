import type { CreatePaymentRequest, PravaSession, PaymentResult, SessionDetails, HealthStatus, ListCurrenciesResult } from "../types/index.js";
export declare class PravaClient {
    private readonly http;
    constructor(baseUrl?: string);
    createPayment(request: CreatePaymentRequest): Promise<PravaSession>;
    getPaymentStatus(sessionId: string): Promise<PaymentResult>;
    getSession(sessionId: string): Promise<SessionDetails>;
    health(): Promise<HealthStatus>;
    listCurrencies(): Promise<ListCurrenciesResult>;
}
//# sourceMappingURL=client.d.ts.map