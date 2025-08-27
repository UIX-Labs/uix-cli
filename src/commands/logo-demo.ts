import * as clack from "@clack/prompts";
import colors from "picocolors";
import {
  showCustomHexagonalLogo,
  showStaticCustomLogo,
} from "../utils/custom-logo";
import {
  showAnimatedUIXLogo,
  matrixRevealLogo,
  progressiveBuildLogo,
  typewriterUIXLogo,
} from "../utils/svg-logo-animation";

export async function logoDemoCommand(): Promise<void> {
  clack.intro(colors.inverse(" Logo Animation Demo "));

  try {
    const action = await clack.select({
      message: "What would you like to see?",
      options: [
        {
          value: "hexagonal",
          label: "🔶 Hexagonal Logo (Your Brand)",
          hint: "Custom animated hexagonal logo",
        },
        {
          value: "hex-variants",
          label: "🎭 Hexagonal Variants",
          hint: "All hexagonal animation styles",
        },
        {
          value: "svg-variants",
          label: "🎨 SVG-Style Variants",
          hint: "Alternative logo animations",
        },
        {
          value: "all",
          label: "🌟 All Animations",
          hint: "Showcase every animation style",
        },
        {
          value: "static",
          label: "📋 Static Logos",
          hint: "Quick display of static versions",
        },
        {
          value: "compare",
          label: "⚖️ Side by Side",
          hint: "Compare different styles",
        },
      ],
    });

    if (clack.isCancel(action)) {
      clack.cancel("Demo cancelled.");
      return;
    }

    switch (action) {
      case "hexagonal":
        await showSingleHexagonalDemo();
        break;
      case "hex-variants":
        await showAllHexagonalVariants();
        break;
      case "svg-variants":
        await showAllSvgVariants();
        break;
      case "all":
        await showAllAnimations();
        break;
      case "static":
        await showStaticLogos();
        break;
      case "compare":
        await showComparison();
        break;
    }

    clack.outro(colors.green("Demo complete! ✨"));
  } catch (error) {
    clack.log.error(
      colors.red(
        `Demo error: ${error instanceof Error ? error.message : "Unknown error"}`,
      ),
    );
    clack.outro(colors.red("Demo failed."));
  }
}

async function showSingleHexagonalDemo(): Promise<void> {
  const effect = await clack.select({
    message: "Choose hexagonal animation style:",
    options: [
      {
        value: "animated",
        label: "🎬 Layer by Layer Build",
        hint: "Builds the logo layer by layer",
      },
      {
        value: "matrix",
        label: "🔋 Matrix Reveal",
        hint: "Matrix-style character reveal",
      },
      {
        value: "pulse",
        label: "💓 Pulsing Effect",
        hint: "Pulsing animation with intensity changes",
      },
      {
        value: "build",
        label: "🏗️ Progressive Build",
        hint: "Builds from center outward",
      },
    ],
  });

  if (clack.isCancel(effect)) return;

  const spinner = clack.spinner();
  spinner.start("Preparing animation...");

  await sleep(500);
  spinner.stop("Ready!");

  await showCustomHexagonalLogo(effect as any, {
    speed: 150,
    useGradient: true,
    showCompanyName: true,
  });

  await waitForKeyPress();
}

async function showAllHexagonalVariants(): Promise<void> {
  const effects = [
    { name: "Layer Build", effect: "animated" },
    { name: "Matrix Reveal", effect: "matrix" },
    { name: "Pulse Effect", effect: "pulse" },
    { name: "Progressive Build", effect: "build" },
  ];

  for (let i = 0; i < effects.length; i++) {
    const effectItem = effects[i];
    if (!effectItem) continue;
    const { name, effect } = effectItem;

    clack.log.step(`${i + 1}/${effects.length}: ${name}`);

    await showCustomHexagonalLogo(effect as any, {
      speed: 120,
      useGradient: true,
      showCompanyName: true,
    });

    if (i < effects.length - 1) {
      await sleep(2000);
      clack.log.info("Next animation in 3 seconds...");
      await sleep(3000);
    }
  }

  clack.log.success("All hexagonal variants shown!");
}

async function showAllSvgVariants(): Promise<void> {
  const effects = [
    { name: "SVG Animation", effect: "svg" },
    { name: "Typewriter", effect: "typewriter" },
    { name: "Matrix", effect: "matrix" },
    { name: "Progressive", effect: "progressive" },
  ];

  for (let i = 0; i < effects.length; i++) {
    const effectItem = effects[i];
    if (!effectItem) continue;
    const { name, effect } = effectItem;

    clack.log.step(`${i + 1}/${effects.length}: ${name}`);

    switch (effect) {
      case "svg":
        await showAnimatedUIXLogo("svg", {
          speed: 120,
          useGradient: true,
          showSubtitle: true,
        });
        break;
      case "typewriter":
        await typewriterUIXLogo(100, "gradient");
        break;
      case "matrix":
        await matrixRevealLogo(2500);
        break;
      case "progressive":
        await progressiveBuildLogo(100);
        break;
    }

    if (i < effects.length - 1) {
      await sleep(2000);
      clack.log.info("Next animation in 3 seconds...");
      await sleep(3000);
    }
  }

  clack.log.success("All SVG variants shown!");
}

async function showAllAnimations(): Promise<void> {
  const shouldConfirm = await clack.confirm({
    message: "This will show all 8+ animations. Continue?",
  });

  if (clack.isCancel(shouldConfirm) || !shouldConfirm) {
    clack.cancel("All animations demo cancelled.");
    return;
  }

  clack.log.info("Starting comprehensive demo...");

  // Show hexagonal variants
  clack.log.step("Part 1: Hexagonal Logo Animations");
  await showAllHexagonalVariants();

  await sleep(3000);

  // Show SVG variants
  clack.log.step("Part 2: SVG-Style Animations");
  await showAllSvgVariants();

  clack.log.success("Complete demo finished!");
}

async function showStaticLogos(): Promise<void> {
  console.clear();
  console.log(colors.bold("\n=== HEXAGONAL LOGO (Your Brand) ==="));
  showStaticCustomLogo(true);

  console.log(colors.bold("\n=== HEXAGONAL LOGO (No Gradient) ==="));
  showStaticCustomLogo(false);

  console.log(colors.bold("\n=== ASCII UIX LOGO ==="));
  console.log(
    colors.cyan(`
██╗   ██╗██╗██╗  ██╗
██║   ██║██║╚██╗██╔╝
██║   ██║██║ ╚███╔╝
██║   ██║██║ ██╔██╗
╚██████╔╝██║██╔╝ ██╗
 ╚═════╝ ╚═╝╚═╝  ╚═╝
`),
  );

  console.log(colors.bold("\n=== COMPARISON COMPLETE ===\n"));
}

async function showComparison(): Promise<void> {
  console.clear();

  console.log(colors.bold(colors.yellow("\n🔶 YOUR HEXAGONAL LOGO:")));
  showStaticCustomLogo(true);

  await sleep(2000);

  console.log(colors.bold(colors.cyan("\n🎨 ALTERNATIVE ASCII LOGO:")));
  console.log(
    colors.cyan(`
    ██╗   ██╗██╗██╗  ██╗
    ██║   ██║██║╚██╗██╔╝
    ██║   ██║██║ ╚███╔╝
    ██║   ██║██║ ██╔██╗
    ╚██████╔╝██║██╔╝ ██╗
     ╚═════╝ ╚═╝╚═╝  ╚═╝
  `),
  );

  console.log(colors.bold("\n📊 COMPARISON NOTES:"));
  console.log(
    colors.dim("• Hexagonal: Reflects your brand's geometric design"),
  );
  console.log(colors.dim("• ASCII: Clean, technical, widely compatible"));
  console.log(colors.dim("• Both support gradient colors and animations"));

  const preference = await clack.select({
    message: "Which style do you prefer for your CLI?",
    options: [
      {
        value: "hexagonal",
        label: "🔶 Hexagonal (Brand Match)",
        hint: "Matches your logo design",
      },
      {
        value: "ascii",
        label: "🎨 ASCII (Clean Text)",
        hint: "Clean technical look",
      },
      {
        value: "both",
        label: "🌟 Use Both",
        hint: "Hexagonal for startup, ASCII for menus",
      },
    ],
  });

  if (!clack.isCancel(preference)) {
    clack.log.success(`Great choice! Using ${preference} style.`);
  }
}

async function waitForKeyPress(): Promise<void> {
  console.log(colors.dim("\nPress Enter to continue..."));
  await clack.text({
    message: "",
    placeholder: "Press Enter...",
  });
}

function sleep(ms: number): Promise<void> {
  return new Promise((resolve) => setTimeout(resolve, ms));
}
