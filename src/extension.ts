// The module 'vscode' contains the VS Code extensibility API
// Import the module and reference it with the alias vscode in your code below
import * as vscode from "vscode";
import * as path from "path";
import * as fs from "fs";
import { StdioClientTransport } from "@modelcontextprotocol/sdk/client/stdio.js";
import { Client } from "@modelcontextprotocol/sdk/client/index.js";
import { registerChatTools } from "./tools";

// This method is called when your extension is activated
// Your extension is activated the very first time the command is executed
export function activate(context: vscode.ExtensionContext) {
  const didChangeEmitter = new vscode.EventEmitter<void>();

  // Use the console to output diagnostic information (console.log) and errors (console.error)
  // This line of code will only be executed once when your extension is activated
  console.log('Congratulations, your extension "hello-world" is now active!');

  // The command has been defined in the package.json file
  // Now provide the implementation of the command with registerCommand
  // The commandId parameter must match the command field in package.json
  const disposable = vscode.commands.registerCommand(
    "hello-world.helloWorld",
    () => {
      // The code you place here will be executed every time your command is executed
      // Display a message box to the user
      vscode.window.showInformationMessage("Hello World from hello-world!");
    }
  );

  context.subscriptions.push(disposable);

  // context.subscriptions.push(
  //   vscode.lm.registerMcpServerDefinitionProvider("exampleProvider", {
  //     onDidChangeMcpServerDefinitions: didChangeEmitter.event,
  //     provideMcpServerDefinitions: async () => {
  //       const extensionPath = context.extensionPath;
  //       const pythonPath = path.join(
  //         extensionPath,
  //         ".venv",
  //         "Scripts",
  //         "python.exe"
  //       );
  //       const serverScript = path.join(
  //         extensionPath,
  //         "calculator-server",
  //         "calculator_server.py"
  //       );

  //       console.log("Python path exists:", fs.existsSync(pythonPath));
  //       console.log("Server script exists:", fs.existsSync(serverScript));

  //       vscode.window.showInformationMessage("Registering.....");
  //       let servers: vscode.McpServerDefinition[] = [];
  //       // const server = new vscode.McpStdioServerDefinition(
  //       //   "exampleProvider",
  //       //   "bash",
  //       //   [
  //       //     "./start-mcp-server.sh",
  //       //     // "C:\\Users\\tehzh\\zhplayground\\extension\\hello-world\\calculator-server\\calculator_server.py",
  //       //   ]
  //       // );
  //       const server = new vscode.McpStdioServerDefinition(
  //         "exampleProvider",
  //         pythonPath,
  //         [serverScript]
  //       );
  //       server.cwd = vscode.Uri.file(extensionPath);
  //       servers.push(server);
  //       return servers;
  //     },
  //     resolveMcpServerDefinition: async (
  //       server: vscode.McpServerDefinition
  //     ) => {
  //       vscode.window.showInformationMessage(
  //         `Starting MCP server: ${server.label}`
  //       );
  //       return server;
  //     },
  //   })
  // );
  // context.subscriptions.push(
  //   vscode.lm.registerMcpServerDefinitionProvider("echoProvider", {
  //     onDidChangeMcpServerDefinitions: didChangeEmitter.event,

  //     provideMcpServerDefinitions: async () => {
  //       const servers: vscode.McpServerDefinition[] = [];

  //       const echoServerPath = path.join(
  //         context.extensionPath,
  //         "echo-server.js"
  //       );

  //       const server = new vscode.McpStdioServerDefinition(
  //         "echoProvider",
  //         "node",
  //         [echoServerPath],
  //       );
  //       server.cwd = vscode.Uri.file(context.extensionPath);

  //       servers.push(server);
  //       return servers;
  //     },

  //     resolveMcpServerDefinition: async (
  //       server: vscode.McpServerDefinition
  //     ) => {
  //       // You can add authentication logic here if needed
  //       vscode.window.showInformationMessage(
  //         `Starting MCP server: ${server.label}`
  //       );
  //       return server;
  //     },
  //   })
  // );

  // const runEchoServerDisposable = vscode.commands.registerCommand(
  //   "hello-world.runEchoServer",
  //   async () => {
  //     try {
  //       const echoServerPath = path.join(
  //         context.extensionPath,
  //         "echo-server.js"
  //       );
  //       const transport = new StdioClientTransport({
  //         command: "node",
  //         args: [echoServerPath],
  //         cwd: context.extensionPath,
  //       });

  //       const client = new Client({ name: "echo-client", version: "1.0.0" });
  //       await client.connect(transport);

  //       const message = await vscode.window.showInputBox({
  //         prompt: "Enter a message to echo",
  //       });
  //       if (message) {
  //         const response = await client.callTool({
  //           name: "echo",
  //           arguments: { message },
  //         });
  //         let text: string | undefined;
  //         if (
  //           response &&
  //           Array.isArray((response as any).content) &&
  //           (response as any).content.length > 0
  //         ) {
  //           const firstContent = (response as any).content[0];
  //           if (
  //             firstContent &&
  //             typeof firstContent === "object" &&
  //             "text" in firstContent
  //           ) {
  //             text = (firstContent aT { text: string }).text;
  //             vscode.window.showInformationMessage(`Response: ${text}`);
  //           }
  //         }
  //       } else {
  //         vscode.window.showWarningMessage("No message entered.");
  //       }
  //     } catch (error) {
  //       vscode.window.showErrorMessage(
  //         `Failed to start echo server: ${
  //           error instanceof Error ? error.message : String(error)
  //         }`
  //       );
  //     }
  //   }
  // );

  // context.subscriptions.push(runEchoServerDisposable);
  registerChatTools(context);
}

// This method is called when your extension is deactivated
export function deactivate() {}
