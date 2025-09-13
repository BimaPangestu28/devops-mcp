import { config } from 'dotenv';

// Load environment variables
config();

export interface Config {
  nodeEnv: string;
  mcpServerName: string;
  mcpVersion: string;
  logLevel: string;
  debug: boolean;
}

export const appConfig: Config = {
  nodeEnv: process.env.NODE_ENV || 'development',
  mcpServerName: process.env.MCP_SERVER_NAME || 'devops-mcp-server',
  mcpVersion: process.env.MCP_VERSION || '0.1.0',
  logLevel: process.env.LOG_LEVEL || 'info',
  debug: process.env.DEBUG === 'true',
};

// Basic validation
export function validateConfig(): void {
  const required = ['mcpServerName', 'mcpVersion'];
  
  for (const key of required) {
    if (!appConfig[key as keyof Config]) {
      throw new Error(`Missing required configuration: ${key}`);
    }
  }
}

// Log configuration (only in development)
if (appConfig.nodeEnv === 'development') {
  console.log('🔧 Configuration loaded:', {
    nodeEnv: appConfig.nodeEnv,
    mcpServerName: appConfig.mcpServerName,
    mcpVersion: appConfig.mcpVersion,
    logLevel: appConfig.logLevel,
    debug: appConfig.debug,
  });
}