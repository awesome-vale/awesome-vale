---
title: "Vale for AI assistants: MCP servers and Claude Code hooks"
description: "How to make AI coding assistants check their writing with Vale: the built-in MCP server, the Claude Code plugin with hooks, and a community MCP server."
heading: Vale for AI assistants
topic: Vale and AI assistants
---

### What is `vale mcp`?

`vale mcp` starts an MCP server that is part of Vale from version 3.31.0. An AI assistant can use it to lint what it wrote with the rules of your project. It can also compile and test a rule before it saves the rule. The server runs on your computer and needs no account. It is experimental, so its tools can change.

### How do I connect Vale to Claude Code, Codex or Cursor?

Run one command from your project:

```sh
claude mcp add vale -- vale mcp   # Claude Code
codex mcp add vale -- vale mcp    # Codex
gemini mcp add vale vale mcp      # Gemini CLI
```

For Cursor, add the server to `.cursor/mcp.json`. For VS Code, use `.mcp.json` in the root of the workspace:

```json
{
  "mcpServers": {
    "vale": {
      "command": "vale",
      "args": ["mcp"]
    }
  }
}
```

### How do I make Claude Code run Vale on every edit?

Install the [Vale agent tools](https://github.com/vale-cli/agent-tools) plugin:

```text
/plugin marketplace add vale-cli/agent-tools
/plugin install vale@agent-tools
```

Its hooks lint each file that the assistant writes. They return the error-level alerts, so the assistant fixes them in the same turn.

### Can Vale detect AI-written text?

No. Vale cannot tell you who wrote a text. It can flag the phrases and patterns that are common in AI writing, with packages such as ai-tells, AvoidAIWriting and vale-llm-slop. See the [writing quality packages](/packages/#writing-quality).
