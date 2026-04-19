import { McpServer, StdioServerTransport } from "@modelcontextprotocol/server";
import * as z from "zod/v4";
import { connectToDb } from "./data/database/utils/with-db";
import GridSetupAdviceService from "./data/database/db-services/grid-setup-advice.service";

const server = new McpServer({
  name: "colossus-mcp-demo",
  version: "1.0.0",
});

const gridSetupAdviceService = new GridSetupAdviceService();

server.registerTool(
  "get-greeting",
  {
    title: "Get Greeting",
    description: "Generate a personalized greeting message",
    inputSchema: z.object({
      name: z.string().describe("Name of the person to greet"),
    }),
  },
  async ({ name }) => {
    return {
      content: [
        {
          type: "text",
          text: `Hello, ${name}! Welcome to the Colossus MCP Demo server.`,
        },
      ],
    };
  },
);

server.registerTool(
  "get-trading-advice-by-date-range",
  {
    title: "Get Trading Advice By Date Range",
    description:
      "Fetch trading setup advice for a given trading pair within a specified time period",
    inputSchema: z.object({
      pair: z.string().describe("The trading pair (e.g. BTCUSDT)"),
      startDate: z
        .iso.datetime()
        .describe("Start date in ISO 8601 format (e.g. 2026-01-01T00:00:00Z)"),
      endDate: z
        .iso.datetime()
        .describe("End date in ISO 8601 format (e.g. 2026-04-19T00:00:00Z)"),
    }),
  },
  async ({ pair, startDate, endDate }) => {
    const results = await gridSetupAdviceService.fetchSetupByDateRange(
      pair,
      new Date(startDate),
      new Date(endDate),
    );

    return {
      content: [
        {
          type: "text",
          text: JSON.stringify(results, null, 2),
        },
      ],
    };
  },
);

async function main() {
  await connectToDb();
  const transport = new StdioServerTransport();
  await server.connect(transport);
}

main().catch((error) => {
  console.error("Fatal error:", error);
  process.exit(1);
});
