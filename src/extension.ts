import * as vscode from 'vscode';

export function activate(context: vscode.ExtensionContext): void {
  const disposable = vscode.commands.registerCommand('insertDateTime.insert', async () => {
    const editor = vscode.window.activeTextEditor;

    if (!editor) {
      return;
    }

    const timestamp = formatDateTime(new Date());

    await editor.edit((editBuilder) => {
      for (const selection of editor.selections) {
        editBuilder.replace(selection, timestamp);
      }
    });
  });

  context.subscriptions.push(disposable);
}

export function deactivate(): void {}

function formatDateTime(date: Date): string {
  const year = date.getFullYear();
  const month = pad2(date.getMonth() + 1);
  const day = pad2(date.getDate());
  const hours = pad2(date.getHours());
  const minutes = pad2(date.getMinutes());
  const offset = formatGmtOffset(date);

  return `${year}-${month}-${day} ${hours}:${minutes} (${offset})`;
}

function formatGmtOffset(date: Date): string {
  const offsetMinutes = -date.getTimezoneOffset();
  const sign = offsetMinutes >= 0 ? '+' : '-';
  const absoluteMinutes = Math.abs(offsetMinutes);
  const hours = pad2(Math.floor(absoluteMinutes / 60));
  const minutes = pad2(absoluteMinutes % 60);

  return `${sign}${hours}${minutes}`;
}

function pad2(value: number): string {
  return value.toString().padStart(2, '0');
}
