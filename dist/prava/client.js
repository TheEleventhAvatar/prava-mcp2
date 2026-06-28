import axios, {} from "axios";
const PRAVA_BASE_URL = process.env.PRAVA_BASE_URL ?? "https://sandbox.api.prava.space";
export class PravaClient {
    http;
    constructor(baseUrl) {
        this.http = axios.create({
            baseURL: baseUrl ?? PRAVA_BASE_URL,
            headers: {
                "Content-Type": "application/json",
            },
            timeout: 30_000,
        });
    }
    async createPayment(request) {
        const response = await this.http.post("/v1/sessions", request);
        return response.data;
    }
    async getPaymentStatus(sessionId) {
        const response = await this.http.get(`/v1/sessions/${encodeURIComponent(sessionId)}/payment-result`);
        return response.data;
    }
    async getSession(sessionId) {
        const response = await this.http.get(`/v1/sessions/${encodeURIComponent(sessionId)}`);
        return response.data;
    }
    async health() {
        const response = await this.http.get("/health");
        return response.data;
    }
    async listCurrencies() {
        const response = await this.http.get("/v1/currencies");
        return response.data;
    }
}
//# sourceMappingURL=client.js.map