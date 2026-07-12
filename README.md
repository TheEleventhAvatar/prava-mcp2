# Prava MCP Server

An [MCP (Model Context Protocol)](https://modelcontextprotocol.io) server that provides payment session management tools via the **Prava** payment API. Enables AI assistants to create and manage payment sessions, poll for payment outcomes, and check API health.

## Features

| Tool | Description |
|------|-------------|
| `create_payment` | Create a new Prava payment session |
| `get_payment_status` | Retrieve the current payment status of a session |
| `wait_for_payment` | Poll until a payment reaches a terminal status (completed, failed, cancelled, expired), with a configurable timeout |
| `get_session` | Get full session details including merchant, user, and amount info |
| `health` | Check if the Prava API is reachable and healthy |

## Prerequisites

- [Node.js](https://nodejs.org/) >= 18
- [npm](https://www.npmjs.com/) (or your preferred package manager)

## Setup

```bash
# Clone the repository
git clone https://github.com/TheEleventhAvatar/prava-mcp2.git
cd prava-mcp

# Install dependencies
npm install

# Build the project
npm run build
```

## Configuration

The server reads configuration from environment variables. Copy the example file and adjust as needed:

```bash
cp .env.example .env
```

| Variable | Default | Description |
|----------|---------|-------------|
| `PRAVA_BASE_URL` | `https://sandbox.api.prava.space` | Prava API base URL (use sandbox for testing) |

## Usage

### Running Locally (Development)

```bash
npm run dev
```

### Running in Production

```bash
npm run build
npm start
```

### Configure as an MCP Server

Add to your MCP client configuration (e.g., Claude Desktop `claude_desktop_config.json`, or Cline / Cursor MCP settings):

```json
{
  "mcpServers": {
    "prava": {
      "command": "node",
      "args": ["/path/to/prava-mcp/dist/server.js"],
      "env": {
        "PRAVA_BASE_URL": "https://sandbox.api.prava.space"
      }
    }
  }
}
```

For development with `tsx` (no build step required):

```json
{
  "mcpServers": {
    "prava": {
      "command": "npx",
      "args": ["tsx", "/path/to/prava-mcp/src/server.ts"],
      "env": {
        "PRAVA_BASE_URL": "https://sandbox.api.prava.space"
      }
    }
  }
}
```

## Tool Reference

### `create_payment`

Creates a new payment session and returns a payment URL.

**Parameters:**

| Parameter | Type | Required | Description |
|-----------|------|----------|-------------|
| `user_id` | `string` | ✅ | User identifier |
| `user_email` | `string` (email) | ✅ | User email address |
| `amount` | `string` | ✅ | Payment amount, e.g. `"99.99"` |
| `currency` | `string` (3 chars) | ✅ | ISO 4217 currency code, e.g. `"USD"` |
| `description` | `string` | ✅ | Payment description |
| `merchant` | `object` | ✅ | Merchant details |
| `merchant.name` | `string` | ✅ | Merchant name |
| `merchant.url` | `string` (URL) | ✅ | Merchant website URL |
| `merchant.country` | `string` (2 chars) | ✅ | ISO 3166-1 alpha-2 country code, e.g. `"US"` |

**Returns:** `session_id`, `payment_url`, `expires_at`, `order_id`

---

### `get_payment_status`

Retrieves the current payment status for a session.

**Parameters:**

| Parameter | Type | Required | Description |
|-----------|------|----------|-------------|
| `session_id` | `string` | ✅ | The payment session ID |

**Returns:** `status` (`pending` | `completed` | `failed` | `cancelled` | `expired`), `transactions[]`

---

### `wait_for_payment`

Polls the payment status until it reaches a terminal state. Useful for blocking workflows until a payment resolves.

**Parameters:**

| Parameter | Type | Required | Default | Description |
|-----------|------|----------|---------|-------------|
| `session_id` | `string` | ✅ | — | The payment session ID |
| `timeout_seconds` | `number` (int, >0) | ❌ | `300` | Maximum seconds to wait before returning a timeout status |

**Returns:** `status` (`completed` | `failed` | `cancelled` | `expired` | `timeout`), `transaction`

---

### `get_session`

Retrieves full details about a payment session.

**Parameters:**

| Parameter | Type | Required | Description |
|-----------|------|----------|-------------|
| `session_id` | `string` | ✅ | The payment session ID |

**Returns:** Full session object including merchant, user, amount, status, and URLs.

---

### `health`

Checks if the Prava API is healthy and reachable.

**Parameters:** None

**Returns:** `{ "healthy": true | false }`

## Project Structure

```
prava-mcp/
├── src/
│   ├── server.ts              # MCP server entry point
│   ├── prava/
│   │   └── client.ts          # Prava API HTTP client (axios)
│   ├── types/
│   │   └── index.ts           # TypeScript type definitions
│   ├── schemas/
│   │   └── payment.ts         # Zod schemas (optional validation)
│   └── tools/
│       ├── createPayment.ts   # create_payment tool handler
│       ├── getPaymentStatus.ts# get_payment_status tool handler
│       ├── waitForPayment.ts  # wait_for_payment tool handler
│       ├── getSession.ts      # get_session tool handler
│       └── health.ts          # health tool handler
├── dist/                      # Compiled JavaScript output
├── package.json
├── tsconfig.json
├── .env.example
└── README.md
```

## Tech Stack

- **[TypeScript](https://www.typescriptlang.org/)** — type-safe development
- **[MCP SDK](https://www.npmjs.com/package/@modelcontextprotocol/sdk)** — Model Context Protocol server framework
- **[Axios](https://axios-http.com/)** — HTTP client for Prava API
- **[Zod](https://zod.dev/)** — runtime schema validation
- **[dotenv](https://www.npmjs.com/package/dotenv)** — environment variable loading

## License

[ISC](LICENSE)