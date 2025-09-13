import { Tool } from '@modelcontextprotocol/sdk/types.js';

export const pingTool: Tool = {
  name: 'ping',
  description: 'Simple ping tool to test MCP server connectivity and responsiveness',
  inputSchema: {
    type: 'object',
    properties: {
      message: {
        type: 'string',
        description: 'Optional message to include in the ping response',
        default: 'Hello from DevOps MCP Server!'
      }
    },
    additionalProperties: false
  }
};

export interface PingRequest {
  message?: string;
}

export interface PingResponse {
  status: 'success';
  message: string;
  timestamp: string;
  server: string;
  version: string;
}

export async function executePing(args: PingRequest): Promise<PingResponse> {
  const message = args.message || 'Hello from DevOps MCP Server!';
  
  return {
    status: 'success',
    message,
    timestamp: new Date().toISOString(),
    server: 'devops-mcp-server',
    version: '0.1.0'
  };
}