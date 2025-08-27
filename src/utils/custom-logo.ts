import colors from "picocolors";

// ASCII representation inspired by the hexagonal logo
const HEXAGONAL_LOGO_FRAMES = {
  // Static version of the hexagonal logo
  static: [
    "      ████████████      ",
    "    ██████████████████    ",
    "  ████████████████████████  ",
    " ██████████████████████████ ",
    "████████████████████████████",
    "████████████████████████████",
    " ██████████████████████████ ",
    "  ████████████████████████  ",
    "    ██████████████████    ",
    "      ████████████      ",
  ],

  // Simplified hexagonal pattern
  simple: [
    "    ▄▄▄▄▄▄▄▄▄▄▄▄    ",
    "  ▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄  ",
    " ▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄ ",
    "▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄",
    "▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄",
    " ▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄ ",
    "  ▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄  ",
    "    ▄▄▄▄▄▄▄▄▄▄▄▄    ",
  ],

  // Layered version showing the stacked segments
  layered: [
    "      ╔═══════════╗      ",
    "    ╔═══════════════╗    ",
    "  ╔═══════════════════╗  ",
    " ╔═════════════════════╗ ",
    "╔═══════════════════════╗",
    "╚═══════════════════════╝",
    " ╚═════════════════════╝ ",
    "  ╚═══════════════════╝  ",
    "    ╚═══════════════╝    ",
    "      ╚═══════════╝      ",
  ],

  // Modern geometric version
  geometric: [
    "      ▲▲▲▲▲▲▲▲▲▲      ",
    "    ▲▲▲▲▲▲▲▲▲▲▲▲▲▲    ",
    "  ▲▲▲▲▲▲▲▲▲▲▲▲▲▲▲▲▲▲  ",
    " ▲▲▲▲▲▲▲▲▲▲▲▲▲▲▲▲▲▲▲▲ ",
    "▲▲▲▲▲▲▲▲▲▲▲▲▲▲▲▲▲▲▲▲▲▲",
    "▼▼▼▼▼▼▼▼▼▼▼▼▼▼▼▼▼▼▼▼▼▼",
    " ▼▼▼▼▼▼▼▼▼▼▼▼▼▼▼▼▼▼▼▼ ",
    "  ▼▼▼▼▼▼▼▼▼▼▼▼▼▼▼▼▼▼  ",
    "    ▼▼▼▼▼▼▼▼▼▼▼▼▼▼    ",
    "      ▼▼▼▼▼▼▼▼▼▼      ",
  ],

  // Hexagonal building blocks
  building: [
    "█",
    "███",
    "█████",
    "███████",
    "█████████",
    "███████████",
    "█████████████",
    "███████████████",
  ],
};

// Color scheme inspired by the yellow-green gradient in the logo
const LOGO_GRADIENT_COLORS = [
  colors.yellow, // Top - bright yellow
  colors.yellow, //
  (text: string) => colors.yellow(text),
  (text: string) => colors.green(text),
  (text: string) => colors.green(text),
  colors.green, //
  colors.green, //
  colors.cyan, // Bottom - cyan
  colors.cyan,
  colors.cyan,
];

// Utility function for delays
function sleep(ms: number): Promise<void> {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

/**
 * Animated hexagonal logo that builds layer by layer
 */
export async function animatedHexagonalLogo(
  options: {
    speed?: number;
    useGradient?: boolean;
    showCompanyName?: boolean;
  } = {},
): Promise<void> {
  const { speed = 150, useGradient = true, showCompanyName = true } = options;

  // Clear screen
  process.stdout.write("\x1Bc");
  console.log("\n".repeat(2));

  // Phase 1: Build the logo layer by layer
  const logoLines = HEXAGONAL_LOGO_FRAMES.static;

  for (let i = 0; i < logoLines.length; i++) {
    process.stdout.write("\x1Bc");
    console.log("\n".repeat(2));

    // Show lines up to current index
    for (let j = 0; j <= i; j++) {
      const line = logoLines[j];
      if (line && useGradient) {
        const colorFunc = LOGO_GRADIENT_COLORS[j] || colors.yellow;
        console.log("  " + colorFunc(line));
      } else if (line) {
        console.log("  " + colors.yellow(line));
      }
    }

    await sleep(speed);
  }

  // Phase 2: Add company name with typewriter effect
  if (showCompanyName) {
    await sleep(speed * 2);
    console.log("");

    const companyText = "UIX";
    process.stdout.write("        ");

    for (let i = 0; i < companyText.length; i++) {
      process.stdout.write(colors.bold(colors.white(companyText[i])));
      await sleep(100);
    }

    console.log("");
    console.log(colors.dim("      TOOLKIT"));
  }

  // Phase 3: Final effects
  await sleep(speed);
  console.log(colors.yellow("      ✨ Ready! ✨"));
  console.log("");
}

/**
 * Matrix-style reveal of the hexagonal logo
 */
export async function matrixHexagonalLogo(
  duration: number = 3000,
): Promise<void> {
  const logoLines = HEXAGONAL_LOGO_FRAMES.static;

  const startTime = Date.now();
  let revealProgress = 0;

  while (Date.now() - startTime < duration) {
    process.stdout.write("\x1Bc");
    console.log("\n".repeat(2));

    revealProgress = (Date.now() - startTime) / duration;

    logoLines.forEach((line, lineIndex) => {
      let outputLine = "  ";

      for (let charIndex = 0; charIndex < line.length; charIndex++) {
        const shouldReveal = Math.random() < revealProgress;
        const originalChar = line[charIndex] || " ";

        if (shouldReveal || originalChar === " ") {
          const colorFunc = LOGO_GRADIENT_COLORS[lineIndex] || colors.yellow;
          outputLine += colorFunc(originalChar);
        } else {
          const randomChar = Math.random() > 0.5 ? "▓" : "▒";
          outputLine += colors.dim(colors.green(randomChar));
        }
      }

      console.log(outputLine);
    });

    await sleep(50);
  }

  // Final clean reveal
  process.stdout.write("\x1Bc");
  console.log("\n".repeat(2));

  logoLines.forEach((line, index) => {
    const colorFunc = LOGO_GRADIENT_COLORS[index] || colors.yellow;
    console.log("  " + colorFunc(line));
  });

  console.log("");
  console.log(colors.dim("      UIX TOOLKIT"));
  console.log("");
}

/**
 * Pulsing hexagonal logo animation
 */
export async function pulsingHexagonalLogo(cycles: number = 3): Promise<void> {
  const logoLines = HEXAGONAL_LOGO_FRAMES.simple;

  for (let cycle = 0; cycle < cycles; cycle++) {
    // Pulse in
    const pulseSteps = 6;
    for (let step = 0; step <= pulseSteps; step++) {
      process.stdout.write("\x1Bc");
      console.log("\n".repeat(2));

      const intensity = step / pulseSteps;

      logoLines.forEach((line, index) => {
        let colorFunc;
        if (intensity < 0.3) {
          colorFunc = colors.dim;
        } else if (intensity < 0.7) {
          colorFunc = LOGO_GRADIENT_COLORS[index] || colors.yellow;
        } else {
          colorFunc = colors.bold;
        }

        console.log("  " + colorFunc(colors.yellow(line)));
      });

      await sleep(200);
    }

    // Pulse out
    for (let step = pulseSteps; step >= 0; step--) {
      process.stdout.write("\x1Bc");
      console.log("\n".repeat(2));

      const intensity = step / pulseSteps;

      logoLines.forEach((line, index) => {
        let colorFunc;
        if (intensity < 0.3) {
          colorFunc = colors.dim;
        } else if (intensity < 0.7) {
          colorFunc = LOGO_GRADIENT_COLORS[index] || colors.yellow;
        } else {
          colorFunc = colors.bold;
        }

        console.log("  " + colorFunc(colors.yellow(line)));
      });

      await sleep(200);
    }
  }

  // Final display
  logoLines.forEach((line, index) => {
    const colorFunc = LOGO_GRADIENT_COLORS[index] || colors.yellow;
    console.log("  " + colorFunc(line));
  });

  console.log("");
  console.log(colors.dim("      UIX TOOLKIT"));
  console.log(colors.yellow("      ✨ Ready! ✨"));
  console.log("");
}

/**
 * Progressive build effect mimicking the layered logo construction
 */
export async function progressiveBuildLogo(speed: number = 120): Promise<void> {
  process.stdout.write("\x1Bc");
  console.log("\n".repeat(2));

  const buildingBlocks = HEXAGONAL_LOGO_FRAMES.building;

  // Build from center outward
  for (let i = 0; i < buildingBlocks.length; i++) {
    const block = buildingBlocks[i];
    if (!block) continue;

    process.stdout.write("\x1Bc");
    console.log("\n".repeat(2));

    // Center the building block
    const padding = " ".repeat(Math.max(0, 12 - block.length / 2));
    const colorFunc = LOGO_GRADIENT_COLORS[i] || colors.yellow;

    console.log("\n".repeat(4));
    console.log(padding + colorFunc(block));
    console.log("\n".repeat(4));

    await sleep(speed);
  }

  // Transform to final hexagonal shape
  await sleep(speed * 2);
  process.stdout.write("\x1Bc");
  console.log("\n".repeat(2));

  const finalLogo = HEXAGONAL_LOGO_FRAMES.layered;
  finalLogo.forEach((line, index) => {
    const colorFunc = LOGO_GRADIENT_COLORS[index] || colors.yellow;
    console.log("  " + colorFunc(line));
  });

  console.log("");
  console.log(colors.bold(colors.white("      UIX")));
  console.log(colors.dim("    TOOLKIT"));
  console.log(colors.yellow("    ✨ Built! ✨"));
  console.log("");
}

/**
 * Main function to show custom hexagonal logo
 */
export async function showCustomHexagonalLogo(
  effect: "animated" | "matrix" | "pulse" | "build" = "animated",
  options: any = {},
): Promise<void> {
  switch (effect) {
    case "animated":
      await animatedHexagonalLogo(options);
      break;
    case "matrix":
      await matrixHexagonalLogo(options.duration || 3000);
      break;
    case "pulse":
      await pulsingHexagonalLogo(options.cycles || 3);
      break;
    case "build":
      await progressiveBuildLogo(options.speed || 120);
      break;
    default:
      await animatedHexagonalLogo(options);
  }
}

// Static logo for quick display
export const CUSTOM_HEXAGONAL_LOGO = `
      ████████████
    ██████████████████
  ████████████████████████
 ██████████████████████████
████████████████████████████
████████████████████████████
 ██████████████████████████
  ████████████████████████
    ██████████████████
      ████████████
`;

export function showStaticCustomLogo(useGradient: boolean = true): void {
  const lines = CUSTOM_HEXAGONAL_LOGO.trim().split("\n");

  if (useGradient) {
    lines.forEach((line, index) => {
      const colorFunc = LOGO_GRADIENT_COLORS[index] || colors.yellow;
      console.log(colorFunc(line));
    });
  } else {
    console.log(colors.yellow(CUSTOM_HEXAGONAL_LOGO));
  }

  console.log(colors.bold(colors.white("      UIX")));
  console.log(colors.dim("    TOOLKIT"));
}
