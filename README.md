# Insert Date Time

VS Code extension that inserts the current local date, time, and GMT offset at the cursor.

## Usage

Default keybinding:

```text
Cmd+Shift+I
```

Inserted format:

```text
2026-05-12 13:15 (-0500)
```

## Run Locally

Install dependencies and compile the extension:

```bash
npm install
npm run compile
```

Open this repository in VS Code:

```bash
code .
```

Press `F5` to launch an Extension Development Host window. In that new VS Code window, open a text editor and press `Cmd+Shift+I`.

## Install Locally

Package the extension as a VSIX:

```bash
npm install -g @vscode/vsce
vsce package
```

Install the generated package:

```bash
code --install-extension insert-date-time-0.0.1.vsix
```

Reload VS Code after installation. The command is available as `Insert Date Time` and is bound to `Cmd+Shift+I` on macOS.
