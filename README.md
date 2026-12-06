<div align="center">

<img src="public/logo-squircle.svg" alt="Trypillia Programming Language" width="160" height="160" />

# Trypillia VS Code Extension

*Language support for Trypillia in Visual Studio Code.*

[![CI](https://github.com/trypillia/vscode-trypillia/actions/workflows/ci.yml/badge.svg)](https://github.com/trypillia/vscode-trypillia/actions/workflows/ci.yml)
[![Release](https://github.com/trypillia/vscode-trypillia/actions/workflows/release.yml/badge.svg)](https://github.com/trypillia/vscode-trypillia/actions/workflows/release.yml)
[![License: CSSM Unlimited License v2.0](https://img.shields.io/badge/License-CSSM%20Unlimited%20License%20v2.0-blue.svg?logo=opensourceinitiative)](LICENSE)

[Features](#features) · [Directory Structure](#directory-structure) · [Development and Build](#development-and-build) · [LSP Integration](#lsp-integration) · [Contributing](#contributing)

---

</div>

This directory contains the source code for the Trypillia language VS Code extension. It provides integration with the language server (`trypillia-lsp`) and basic syntax highlighting.

## Features

- **Syntax Highlighting**: TextMate grammar for `.try` files covering comments, strings with escape sequences, keywords, function names, numbers, and operators.
- **Editing Support**: Line comments (`//`), bracket matching, and auto-closing and surrounding pairs for `{}`, `[]`, `()`, and `""`.
- **Language Server Integration**: Connects to the Trypillia language server (`trypillia-lsp`) to provide semantic highlighting, autocompletion, signature help, and live error checking.

## Directory Structure

```
vscode-extension/
+-- src/                           # TypeScript frontend/client
|   \-- extension.ts               # Extension entry point & LSP client setup
+-- syntaxes/                      # TextMate configurations
|   \-- trypillia.tmLanguage.json  # Syntax highlighting rules
+-- language-configuration.json    # Language rules (brackets, comments)
+-- package.json                   # VS Code extension manifest
\-- tsconfig.json                  # TypeScript compiler configuration
```

## Development and Build

Node.js and `npm` are required to work with the extension. Follow these steps:

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Compile the extension:**
   ```bash
   npm run compile
   ```

3. **Run in development mode:**
   Open this directory in VS Code and press `F5` to launch a new Extension Development Host window with the extension loaded.

## LSP Integration

The extension client is configured to spawn `trypillia-lsp` as a local process. Ensure that the language server binary (`trypillia-lsp`) is built and available in your system path (or configured via extension settings), otherwise diagnostics and autocomplete will not function.

## Contributing

Contributions are welcome and appreciated! Here's how you can contribute:

1. Fork the project
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

Please make sure to update tests as appropriate and adhere to the existing coding style.

## License

This project is licensed under the CSSM Unlimited License v2.0 (CSSM-ULv2). See the [LICENSE](LICENSE) file for details.
