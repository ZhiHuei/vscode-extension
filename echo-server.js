"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const mcp_js_1 = require("@modelcontextprotocol/sdk/server/mcp.js");
const zod_1 = require("zod");
const server = new mcp_js_1.McpServer({
    name: "echo-server",
    version: "1.0.0",
});
server.registerResource("echo", new mcp_js_1.ResourceTemplate("echo://{message}", { list: undefined }), {
    title: "Echo Resource",
    description: "Echoes back messages as resources.",
}, async (uri, { message }) => ({
    contents: [
        {
            uri: uri.href,
            text: `Resource Echo: ${message}`,
        },
    ],
}));
server.registerTool("echo", {
    title: "Echo Tool",
    description: "Echoes back the provided message.",
    inputSchema: { message: zod_1.z.string() },
}, async ({ message }) => ({
    content: [
        {
            type: "text",
            text: `Tool Echo: ${message}`
        }
    ]
}));
const stdio_js_1 = require("@modelcontextprotocol/sdk/server/stdio.js");
async function main() {
    const transport = new stdio_js_1.StdioServerTransport();
    await server.connect(transport);
}
main().catch((error) => {
    console.error("Error starting echo server:", error);
    process.exit(1);
});
//# sourceMappingURL=echo-server.js.map