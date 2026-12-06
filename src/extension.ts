import * as fs from 'fs';
import * as path from 'path';
import { commands, window, workspace } from 'vscode';

import {
  LanguageClient,
  LanguageClientOptions,
  ServerOptions
} from 'vscode-languageclient/node';

const SERVER_NAME = 'trypillia-lsp';

let client: LanguageClient;

function isExecutableFile(file: string): boolean {
  try {
    if (!fs.statSync(file).isFile()) {
      return false;
    }
    fs.accessSync(file, fs.constants.X_OK);
    return true;
  } catch {
    return false;
  }
}

function findInPath(command: string): string | undefined {
  const fileName = process.platform === 'win32' ? `${command}.exe` : command;
  for (const dir of (process.env.PATH ?? '').split(path.delimiter)) {
    if (dir === '') {
      continue;
    }
    const candidate = path.join(dir, fileName);
    if (isExecutableFile(candidate)) {
      return candidate;
    }
  }
  return undefined;
}

async function reportMissingServer(problem: string): Promise<void> {
  const openSettings = 'Open Settings';
  const choice = await window.showErrorMessage(
    `${problem}. Syntax highlighting still works, but diagnostics and autocompletion need the language server. ` +
      `Build ${SERVER_NAME} and add it to your PATH, or set "trypillia.serverPath".`,
    openSettings
  );
  if (choice === openSettings) {
    await commands.executeCommand('workbench.action.openSettings', 'trypillia.serverPath');
  }
}

export function activate() {
  // Use the configured executable, or look up trypillia-lsp in PATH
  const configuredPath = workspace.getConfiguration('trypillia').get<string>('serverPath', '').trim();
  const serverCommand = configuredPath !== '' ? configuredPath : findInPath(SERVER_NAME);

  if (serverCommand === undefined || !isExecutableFile(serverCommand)) {
    const problem = configuredPath !== ''
      ? `"${configuredPath}" set in "trypillia.serverPath" is not an executable file`
      : `"${SERVER_NAME}" was not found in your PATH`;
    void reportMissingServer(problem);
    return;
  }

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

  // The client already reports start failures itself, so just avoid an unhandled rejection.
  client.start().catch(() => undefined);
}

export function deactivate(): Thenable<void> | undefined {
  if (!client) {
    return undefined;
  }
  return client.stop();
}
