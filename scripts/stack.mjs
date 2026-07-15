#!/usr/bin/env node

import { realpathSync } from "node:fs";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { spawnSync } from "node:child_process";

import { projectNameForPath } from "./stack-name.mjs";

const scriptDirectory = dirname(fileURLToPath(import.meta.url));
const root = realpathSync(resolve(scriptDirectory, ".."));
const projectName = projectNameForPath(root);
const [command, ...args] = process.argv.slice(2);

function runCompose(composeArgs, options = {}) {
  const result = spawnSync(
    "docker",
    ["compose", "--project-name", projectName, ...composeArgs],
    {
      cwd: root,
      env: process.env,
      encoding: options.capture ? "utf8" : undefined,
      stdio: options.capture ? ["ignore", "pipe", "inherit"] : "inherit",
    },
  );

  if (result.error) {
    console.error(`Unable to run Docker Compose: ${result.error.message}`);
    process.exit(1);
  }

  if (result.status !== 0) {
    process.exit(result.status ?? 1);
  }

  return options.capture ? result.stdout.trim() : "";
}

function printUrl() {
  const published = runCompose(["port", "web", "3000"], { capture: true });
  const port = published.match(/:(\d+)$/)?.[1];

  if (port) {
    console.log(`\nStack: ${projectName}`);
    console.log(`Web:   http://127.0.0.1:${port}`);
  }
}

function printHelp() {
  console.log(`Usage: pnpm stack <command> [options]

Commands:
  up       Build and start this checkout, then print its assigned URL
  down     Stop this checkout (add --volumes to delete its data)
  test     Run Vitest in the web image
  e2e      Start the stack and run Playwright in its test image
  logs     Show Compose logs
  ps       Show this checkout's containers and ports
  port     Show the published web port
  config   Print the resolved Compose configuration
  exec     Run a command in a running service

Every invocation uses the path-derived project name: ${projectName}`);
}

switch (command) {
  case "up":
    runCompose(["up", "--build", "--detach", "--wait", ...args]);
    printUrl();
    break;
  case "down":
    runCompose(["down", ...args]);
    break;
  case "test":
    runCompose([
      "run",
      "--rm",
      "--build",
      "--no-deps",
      "web",
      "pnpm",
      "test",
      ...args,
    ]);
    break;
  case "e2e":
    runCompose(["up", "--build", "--detach", "--wait", "db", "web"]);
    runCompose(["--profile", "test", "build", "e2e"]);
    runCompose([
      "--profile",
      "test",
      "run",
      "--rm",
      "--no-deps",
      "e2e",
      ...args,
    ]);
    break;
  case "port":
    printUrl();
    break;
  case "logs":
  case "ps":
  case "config":
  case "exec":
  case "restart":
    runCompose([command, ...args]);
    break;
  case undefined:
  case "help":
  case "--help":
  case "-h":
    printHelp();
    break;
  default:
    console.error(`Unknown stack command: ${command}\n`);
    printHelp();
    process.exit(1);
}
