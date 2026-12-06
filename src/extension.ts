import { workspace } from 'vscode';

import {
  LanguageClient,
  LanguageClientOptions,
  ServerOptions
} from 'vscode-languageclient/node';

let client: LanguageClient;

export function activate() {
  // Use the configured executable, or look up trypillia-lsp in PATH
  const configuredPath = workspace.getConfiguration('trypillia').get<string>('serverPath', '').trim();
  const serverCommand = configuredPath !== '' ? configuredPath : 'trypillia-lsp';

  const serverOptions: ServerOptions = {
    run: { command: serverCommand },
    debug: { command: serverCommand }
  };

  const clientOptions: LanguageClientOptions = {
    documentSelector: [{ scheme: 'file', language: 'trypillia' }],
    synchronize: {
      fileEvents: workspace.createFileSystemWatcher('**/*.try')
    }
  };

  client = new LanguageClient(
    'trypilliaLanguageServer',
    'Trypillia Language Server',
    serverOptions,
    clientOptions
  );

  client.start();
}

export function deactivate(): Thenable<void> | undefined {
  if (!client) {
    return undefined;
  }
  return client.stop();
}
