import { McpServer, StdioServerTransport } from "@modelcontextprotocol/server";
import * as z from "zod/v4";

const server = new McpServer({
  name: "colossus-mcp-demo",
  version: "1.0.0",
});

server.registerTool("get-greeting", {
  title: "Get Greeting",
  description: "Generate a personalized greeting message",
  inputSchema: z.object({
    name: z.string().describe("Name of the person to greet"),
  }),
}, async ({ name }) => {
  return {
    content: [
      {
        type: "text",
        text: `Hello, ${name}! Welcome to the Colossus MCP Demo server.`,
      },
    ],
  };
});

async function main() {
  const transport = new StdioServerTransport();
  await server.connect(transport);
}

main().catch((error) => {
  console.error("Fatal error:", error);
  process.exit(1);
});
