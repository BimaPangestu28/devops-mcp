# 🚀 DevOps MCP Server

A Model Context Protocol (MCP) server for DevOps automation and server management. This project enables natural language interactions with servers, deployments, and infrastructure through AI assistants like Claude.

## 📋 Features (MVP)

- ✅ **MCP Protocol Integration** - Full compatibility with Claude and other MCP clients
- ✅ **Ping Tool** - Basic connectivity testing and server health check
- 🔄 **TypeScript Support** - Type-safe development with modern ES2022
- 🔧 **Environment Configuration** - Flexible configuration management
- 📝 **Comprehensive Logging** - Debug and monitoring capabilities

## 🛠️ Prerequisites

- **Node.js** >= 18.0.0 (recommended: >= 20.0.0)
- **pnpm** >= 9.0.0 (install via: `npm install -g pnpm`)
- **Claude Desktop** or other MCP-compatible client

## 📦 Installation

### 1. Clone and Setup

```bash
# Clone the repository
git clone git@github.com:BimaPangestu28/devops-mcp.git
cd devops-mcp

# Install dependencies
pnpm install

# Setup environment
cp .env.example .env
```

### 2. Configure Environment

Edit `.env` file:

```bash
# Environment Configuration
NODE_ENV=development

# MCP Server Configuration
MCP_SERVER_NAME=devops-mcp-server
MCP_VERSION=0.1.0

# Logging
LOG_LEVEL=info

# Optional: Development settings
DEBUG=true
```

### 3. Start Development Server

```bash
# Run in development mode
pnpm dev
```

You should see output like:
```
🚀 DevOps MCP Server started successfully!
📋 Server: devops-mcp-server v0.1.0
🔧 Environment: development
📟 Available tools: ping
```

## 🔗 Connecting to Claude Desktop

### 1. Configure Claude Desktop

Add to your Claude Desktop configuration (`~/Library/Application Support/Claude/claude_desktop_config.json` on macOS):

```json
{
  "mcpServers": {
    "devops-mcp": {
      "command": "node",
      "args": ["/path/to/devops-mcp/dist/index.js"],
      "env": {
        "NODE_ENV": "production"
      }
    }
  }
}
```

### 2. Build for Production

```bash
# Build TypeScript to JavaScript
pnpm build

# Test production build
pnpm start
```

### 3. Restart Claude Desktop

After updating the configuration, restart Claude Desktop to load the MCP server.

## 🧪 Testing the Connection

Once connected to Claude, try these commands:

### Ping Test
```
Can you ping the DevOps MCP server?
```

Expected response:
```json
{
  "status": "success",
  "message": "Hello from DevOps MCP Server!",
  "timestamp": "2024-09-14T06:30:00.000Z",
  "server": "devops-mcp-server",
  "version": "0.1.0"
}
```

### Custom Message
```
Ping the server with message "Hello World!"
```

## 📁 Project Structure

```
devops-mcp/
├── src/
│   ├── index.ts           # Main MCP server entry point
│   ├── config.ts          # Environment configuration
│   └── tools/
│       └── ping.ts        # Ping tool implementation
├── dist/                  # Compiled JavaScript output
├── docs/                  # Documentation
├── .env.example          # Environment template
├── tsconfig.json         # TypeScript configuration
└── package.json          # Project dependencies
```

## 🔧 Available Scripts

```bash
# Development
pnpm dev                  # Start development server with hot reload
pnpm build               # Build TypeScript to JavaScript
pnpm start               # Run production server

# Utilities
pnpm test                # Run tests (coming soon)
```

## 🛠️ Available Tools

### `ping`
**Description**: Test MCP server connectivity and responsiveness

**Parameters**:
- `message` (optional): Custom message to include in response

**Example Usage**:
```
Ping the server
Ping with message "System check"
```

## 🚧 Roadmap (Post-MVP)

- [ ] **Server Management** - SSH-based server operations (start/stop/restart)
- [ ] **Docker Integration** - Container lifecycle management
- [ ] **Kubernetes Support** - Pod and deployment management
- [ ] **Real-time Monitoring** - Server metrics and health checks
- [ ] **Deployment Tools** - Automated application deployments
- [ ] **Database Integration** - Server inventory and history
- [ ] **Security Features** - Encrypted credential storage
- [ ] **WebSocket Support** - Real-time updates and notifications

## 🐛 Troubleshooting

### Server Won't Start

1. **Check Node.js version**: `node --version` (should be >= 18)
2. **Verify pnpm installation**: `pnpm --version`
3. **Install dependencies**: `pnpm install`
4. **Check environment file**: Ensure `.env` exists and is properly configured

### Claude Connection Issues

1. **Verify file path** in Claude Desktop config
2. **Build the project**: `pnpm build`
3. **Check permissions** on the project directory
4. **Restart Claude Desktop** after configuration changes
5. **Check Claude logs** for connection errors

### Debug Mode

Enable debug logging by setting `DEBUG=true` in your `.env` file:

```bash
DEBUG=true
pnpm dev
```

### Common Error Messages

**"Missing required configuration"**
- Ensure all required environment variables are set in `.env`

**"ENOENT: no such file or directory"**
- Run `pnpm build` before using production mode
- Check file paths in Claude Desktop configuration

## 📊 Development Status

- ✅ **Phase 1**: Project Setup - Complete
- ✅ **Phase 2**: Dependencies & Configuration - Complete  
- ✅ **Phase 3**: Core MCP Implementation - Complete
- ✅ **Phase 4**: Testing & Documentation - Complete
- 🔄 **Next**: Advanced Tools Implementation

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch: `git checkout -b feature/amazing-feature`
3. Commit changes: `git commit -m 'Add amazing feature'`
4. Push to branch: `git push origin feature/amazing-feature`
5. Open a Pull Request

## 📜 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 💬 Support

- 🐛 **Issues**: [GitHub Issues](https://github.com/BimaPangestu28/devops-mcp/issues)
- 📧 **Email**: [bimapangestu28@gmail.com](mailto:bimapangestu28@gmail.com)
- 💬 **Discussions**: [GitHub Discussions](https://github.com/BimaPangestu28/devops-mcp/discussions)

---

**Built with ❤️ using TypeScript, MCP SDK, and modern DevOps practices**