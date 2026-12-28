---
title: "Vale editor plugins: VS Code, Neovim, JetBrains and more"
description: "{count} ways to see Vale alerts while you write: plugins and language servers for VS Code, Neovim, JetBrains IDEs, Emacs, Sublime Text, Zed and Obsidian."
heading: Vale in your editor
topic: Vale in editors
---

### How do I use Vale in VS Code?

Install the [Vale Linter](https://marketplace.visualstudio.com/items?itemName=ChrisChinchilla.vale-vscode) extension. It also works in Cursor and other editors that are based on VS Code. The extension shows alerts as you type and offers quick fixes. It needs a `.vale.ini` in your project and Vale 3.10.0 or later. If Vale is not on your `PATH`, the extension downloads its own copy.

### How do I use Vale in Neovim?

There are three ways, and each one is on this list:

- [nvim-lspconfig](https://github.com/neovim/nvim-lspconfig/blob/master/doc/configs.md#vale_ls) runs vale-ls, the language server. Turn it on with `vim.lsp.enable('vale_ls')`.
- [nvim-lint](https://github.com/mfussenegger/nvim-lint/blob/master/lua/lint/linters/vale.lua) runs the `vale` command and shows its alerts as diagnostics.
- [ALE](https://github.com/dense-analysis/ale/blob/master/ale_linters/markdown/vale.vim) does the same in Vim and in Neovim.

[mason.nvim](https://github.com/mason-org/mason-registry/tree/main/packages/vale) can install Vale and vale-ls for you.

### What is vale-ls?

[vale-ls](https://github.com/vale-cli/vale-ls) is the Vale language server. It gives any editor that supports the Language Server Protocol diagnostics, hover text, autocomplete and quick fixes. Most people do not start it themselves. An editor plugin does, such as the plugins for VS Code and Sublime Text on this list.

### Does the editor plugin install Vale for me?

That depends on the plugin. vale-ls can download Vale and keep it up to date, and plugins such as the VS Code extension and LSP-vale-ls use that. Plugins that call the command-line tool, such as nvim-lint and ALE, need `vale` on your `PATH`.

### Why does my editor show no alerts?

Run `vale` on the same file in a terminal. The plugin reads the same configuration, so the terminal shows the real problem:

- `E100 [.vale.ini not found]` means that the project has no configuration file.
- `The StylesPath '…' doesn't exist` means that the styles are not installed. Run `vale sync`.
