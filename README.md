# Colossus MCP Demo

An MCP (Model Context Protocol) server that exposes trading setup advice tools via the standard MCP interface.

## Prerequisites

- Node.js
- MongoDB instance (connection string via environment variable)

## Setup

1. Install dependencies:

```bash
npm install
```

2. Create a `.env` file in the project root:

```
MONGO_CONNECTION_STRING=<your-mongodb-uri>
```

## Scripts

| Command         | Description                  |
| --------------- | ---------------------------- |
| `npm run build` | Bundle the project           |
| `npm run start` | Run the bundled server       |
| `npm run dev`   | Build and run in one step    |
| `npm run typecheck` | Type-check without emitting |

## MCP Tools

### `get-greeting`

Returns a personalized greeting message.

**Input:** `name` (string)

### `get-trading-advice-by-date-range`

Fetches trading setup advice for a given pair within a date range.

**Input:**

- `pair` (string) — trading pair, e.g. `BTCUSDT`
- `startDate` (ISO 8601 datetime)
- `endDate` (ISO 8601 datetime)
