module.exports = {
  version: "6.0",
  title: "Zero",
  icon: "icon.png",
  description: "The coding agent that answers to you, your model, your machine, your rules.",
  link: "https://github.com/Gitlawb/zero",

  path: "plugin",

  install: [{
    method: "shell.run",
    params: {
      message: "npm install -g @gitlawb/zero@latest"
    }
  }],

  uninstall: [{
    method: "shell.run",
    params: {
      message: "npm uninstall -g @gitlawb/zero"
    }
  }, {
    method: "fs.rm",
    params: {
      path: "."
    }
  }],

  update: [{
    method: "shell.run",
    params: {
      message: "git pull"
    }
  }, {
    method: "shell.run",
    params: {
      message: "npm install -g @gitlawb/zero@latest"
    }
  }],

  run: [{
    id: "run",
    method: "shell.run",
    params: {
      // Run inside the caller's project so Zero operates on that folder.
      message: "zero",
      path: "{{args.cwd}}",
      input: true,
      buffer: 1024
    }
  }]
}
