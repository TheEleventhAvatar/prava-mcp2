import axios, { type AxiosInstance } from "axios";
import type {
  CreatePaymentRequest,
  PravaSession,
  PaymentResult,
  SessionDetails,
  HealthStatus,
  ListCurrenciesResult,
} from "../types/index.js";

const PRAVA_BASE_URL = process.env.PRAVA_BASE_URL ?? "https://sandbox.api.prava.space";

export class PravaClient {
  private readonly http: AxiosInstance;

  constructor(baseUrl?: string) {
    this.http = axios.create({
      baseURL: baseUrl ?? PRAVA_BASE_URL,
      headers: {
        "Content-Type": "application/json",
      },
      timeout: 30_000,
    });
  }

  async createPayment(request: CreatePaymentRequest): Promise<PravaSession> {
    const response = await this.http.post<PravaSession>("/v1/sessions", request);
    return response.data;
  }

  async getPaymentStatus(sessionId: string): Promise<PaymentResult> {
    const response = await this.http.get<PaymentResult>(
      `/v1/sessions/${encodeURIComponent(sessionId)}/payment-result`
    );
    return response.data;
  }

  async getSession(sessionId: string): Promise<SessionDetails> {
    const response = await this.http.get<SessionDetails>(
      `/v1/sessions/${encodeURIComponent(sessionId)}`
    );
    return response.data;
  }

  async health(): Promise<HealthStatus> {
    const response = await this.http.get<HealthStatus>("/health");
    return response.data;
  }

  async listCurrencies(): Promise<ListCurrenciesResult> {
    const response = await this.http.get<ListCurrenciesResult>("/v1/currencies");
    return response.data;
  }
}