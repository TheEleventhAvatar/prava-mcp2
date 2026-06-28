import { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import { StdioServerTransport } from "@modelcontextprotocol/sdk/server/stdio.js";
import { PravaClient } from "./prava/client.js";
import { createPayment } from "./tools/createPayment.js";
import { getPaymentStatus } from "./tools/getPaymentStatus.js";
import { waitForPayment } from "./tools/waitForPayment.js";
import { getSession } from "./tools/getSession.js";
import { health as healthTool } from "./tools/health.js";
import { z } from "zod";

import "dotenv/config";

const client = new PravaClient();

const server = new McpServer({
  name: "prava-mcp",
  version: "1.0.0",
});

server.tool(
  "create_payment",
  "Create a new Prava payment session",
  {
    user_id: z.string().describe("User identifier"),
    user_email: z.string().email().describe("User email address"),
    amount: z.string().describe("Payment amount as a string, e.g. '99.99'"),
    currency: z.string().length(3).describe("3-letter ISO currency code, e.g. USD"),
    description: z.string().describe("Payment description"),
    merchant: z
      .object({
        name: z.string().describe("Merchant name"),
        url: z.string().url().describe("Merchant website URL"),
        country: z.string().length(2).describe("2-letter ISO country code, e.g. US"),
      })
      .describe("Merchant details"),
  },
  async (args) => createPayment(client, args)
);

server.tool(
  "get_payment_status",
  "Get the current payment status for a session",
  {
    session_id: z.string().describe("The payment session ID"),
  },
  async (args) => getPaymentStatus(client, args)
);

server.tool(
  "wait_for_payment",
  "Wait until a payment reaches a terminal status (completed, failed, cancelled, or expired), polling automatically",
  {
    session_id: z.string().describe("The payment session ID"),
    timeout_seconds: z
      .number()
      .int()
      .positive()
      .default(300)
      .describe("Maximum seconds to wait before returning a timeout status"),
  },
  async (args) => waitForPayment(client, args)
);

server.tool(
  "get_session",
  "Get full details about a payment session",
  {
    session_id: z.string().describe("The payment session ID"),
  },
  async (args) => getSession(client, args)
);

server.tool(
  "health",
  "Check if the Prava API is healthy and reachable",
  {},
  async () => healthTool(client)
);

async function main() {
  const transport = new StdioServerTransport();
  await server.connect(transport);
  console.error("Prava MCP server running on stdio");
}

main().catch((err) => {
  console.error("Failed to start Prava MCP server:", err);
  process.exit(1);
});