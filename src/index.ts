#!/usr/bin/env node

import { Command } from "commander";
import * as clack from "@clack/prompts";
import colors from "picocolors";
import { boilerplateCommand } from "./commands/boilerplate";
import { packageCommand } from "./commands/package";
import { generateLogoCommand } from "./commands/generate-logo";
import { logoDemoCommand } from "./commands/logo-demo";
import {
  showCustomHexagonalLogo,
  showStaticCustomLogo,
} from "./utils/custom-logo";

import { version } from "../package.json";

const program = new Command();

// Custom logo configuration for hexagonal logo
const CUSTOM_LOGO_CONFIG = {
  effect: "animated" as const,
  speed: 150,
  useGradient: true,
  showCompanyName: true,
};

async function main() {
  console.clear();

  // Show animated custom hexagonal logo
  await showCustomHexagonalLogo(CUSTOM_LOGO_CONFIG.effect, CUSTOM_LOGO_CONFIG);

  program
    .name("uix")
    .description(
      "A CLI tool for cloning organization boilerplates and managing npm packages",
    )
    .version(version);

  program
    .command("boilerplate")
    .alias("bp")
    .description("Clone organization boilerplate repositories")
    .action(async () => {
      await boilerplateCommand();
    });

  program
    .command("package")
    .alias("pkg")
    .description("Install and manage npm packages in projects")
    .action(async () => {
      await packageCommand();
    });

  program
    .command("generate-logo")
    .alias("logo")
    .description("Generate ASCII art logos for your CLI")
    .action(async () => {
      await generateLogoCommand();
    });

  program
    .command("demo")
    .alias("show")
    .description("Showcase all logo animations and effects")
    .action(async () => {
      await logoDemoCommand();
    });

  // If no arguments provided, show interactive menu
  if (process.argv.length <= 2) {
    await showMainMenu();
    return;
  }

  program.parse();
}

async function showMainMenu() {
  // Show a quick static logo for interactive menu
  console.log("");
  showStaticCustomLogo(true);
  console.log("");
  clack.intro(colors.inverse(" Welcome to UIX CLI "));

  const choice = await clack.select({
    message: "What would you like to do?",
    options: [
      {
        value: "boilerplate",
        label: "📦 Clone Boilerplate",
        hint: "Clone organization boilerplate repositories",
      },
      {
        value: "package",
        label: "📋 Manage Packages",
        hint: "Install and manage npm packages",
      },
      {
        value: "logo",
        label: "🎨 Generate Logo",
        hint: "Create ASCII art logos for your CLI",
      },
      {
        value: "demo",
        label: "🎭 Logo Demo",
        hint: "Showcase all logo animations",
      },
      {
        value: "exit",
        label: "👋 Exit",
        hint: "Exit the CLI",
      },
    ],
  });

  if (clack.isCancel(choice)) {
    clack.cancel("Operation cancelled.");
    process.exit(0);
  }

  switch (choice) {
    case "boilerplate":
      await boilerplateCommand();
      break;
    case "package":
      await packageCommand();
      break;
    case "logo":
      await generateLogoCommand();
      break;
    case "demo":
      await logoDemoCommand();
      break;
    case "exit":
      clack.outro(colors.green("Thanks for using UIX CLI! 👋"));
      break;
  }
}

// Handle uncaught errors gracefully
process.on("uncaughtException", (error) => {
  clack.log.error(colors.red(`Unexpected error: ${error.message}`));
  process.exit(1);
});

process.on("unhandledRejection", (reason) => {
  clack.log.error(colors.red(`Unhandled rejection: ${reason}`));
  process.exit(1);
});

// Handle Ctrl+C gracefully
process.on("SIGINT", () => {
  clack.cancel("Operation cancelled.");
  process.exit(0);
});

main().catch((error) => {
  clack.log.error(colors.red(`Error: ${error.message}`));
  process.exit(1);
});
