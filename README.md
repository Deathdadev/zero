# Zero Pinokio Plugin

This folder is a Pinokio plugin launcher for [Gitlawb/zero](https://github.com/Gitlawb/zero).

It installs the published `@gitlawb/zero` CLI globally and launches `zero` inside the caller's current project folder so the agent works against the project you opened in Pinokio.

## What It Does

- installs Zero with one click from Pinokio
- updates the plugin checkout and the global Zero package
- runs Zero as an interactive terminal agent in the current project
- leaves provider configuration to the user through environment variables or Zero's built-in setup commands

## How To Use

1. Install the plugin from Pinokio.
2. Open any project folder in Pinokio.
3. Launch `Zero` from that folder.
4. On first run, follow the setup wizard or run `zero setup` in the terminal.
5. Use `zero doctor` to verify keys, providers, and connectivity.

## Provider Setup

Zero supports many providers (OpenAI, Anthropic, Gemini, Groq, OpenRouter, Ollama, LM Studio, and more). Common environment variable setups from the upstream project:

### OpenAI

```bash
export OPENAI_API_KEY=sk-your-key-here
```

### Anthropic

```bash
export ANTHROPIC_API_KEY=your-anthropic-key-here
```

### Gemini

```bash
export GEMINI_API_KEY=your-gemini-key-here
```

### Ollama (local)

Run Ollama locally, then use `zero setup` or `zero providers detect` to pick a local model.

You can also skip manual environment setup and use Zero's in-app setup wizard (`zero setup`) or slash commands such as `/provider` and `/model` inside the TUI.

## Programmatic Access

This Pinokio plugin does not expose an HTTP server. It launches an interactive terminal application.

### JavaScript

Launch Zero from Node.js with inherited terminal I/O:

```js
const { spawn } = require("node:child_process")

const child = spawn("zero", {
  cwd: process.cwd(),
  stdio: "inherit",
  shell: true
})

child.on("exit", (code) => {
  process.exit(code ?? 0)
})
```

Run a one-shot headless task:

```js
const { spawn } = require("node:child_process")

const child = spawn("zero", ["exec", "fix the failing test in ./pkg"], {
  cwd: process.cwd(),
  stdio: "inherit",
  shell: true
})

child.on("exit", (code) => {
  process.exit(code ?? 0)
})
```

### Python

Launch Zero from Python with inherited terminal I/O:

```python
import os
import subprocess

raise SystemExit(
    subprocess.run(["zero"], cwd=os.getcwd()).returncode
)
```

Headless exec:

```python
import os
import subprocess

raise SystemExit(
    subprocess.run(
        ["zero", "exec", "explain the main entry point"],
        cwd=os.getcwd(),
    ).returncode
)
```

### Curl

There is no plugin-managed HTTP endpoint to call with `curl`. For scripted automation, use `zero exec` or the stream-JSON protocol documented in the upstream [STREAM_JSON_PROTOCOL.md](https://github.com/Gitlawb/zero/blob/main/docs/STREAM_JSON_PROTOCOL.md).

## Notes

- Upstream install command: `npm install -g @gitlawb/zero`
- Upstream start command: `zero`
- Headless mode: `zero exec "your task here"`
- Upstream repository: <https://github.com/Gitlawb/zero>

## Development notes
- Structure used as a template for this plugin: https://github.com/cocktailpeanut/openclaude
- Install details: <https://github.com/Gitlawb/zero/blob/main/docs/INSTALL.md>
