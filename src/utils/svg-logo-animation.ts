import colors from "picocolors";

// ASCII representation of the UIX logo inspired by the SVG
const UIX_LOGO_FRAMES = {
  // Progressive drawing frames for the logo
  frame1: `
    ██╗   ██╗
    ██║   ██║
    ██║   ██║
    ██║   ██║
    ╚██████╔╝
     ╚═════╝
`,

  frame2: `
    ██╗   ██╗██╗
    ██║   ██║██║
    ██║   ██║██║
    ██║   ██║██║
    ╚██████╔╝██║
     ╚═════╝ ╚═╝
`,

  frame3: `
    ██╗   ██╗██╗██╗  ██╗
    ██║   ██║██║╚██╗██╔╝
    ██║   ██║██║ ╚███╔╝
    ██║   ██║██║ ██╔██╗
    ╚██████╔╝██║██╔╝ ██╗
     ╚═════╝ ╚═╝╚═╝  ╚═╝
`,

  // Stylized version inspired by the SVG gradient
  stylized: [
    "    ▄▄▄▄▄▄▄   ▄▄▄▄▄   ▄▄   ▄▄▄",
    "   ███    ███  ███     ███ ███  ",
    "   ███    ███  ███      █████   ",
    "   ███    ███  ███       ███    ",
    "   ███    ███  ███      █████   ",
    "    ▀▀▀▀▀▀▀   ▀▀▀     ███ ███  ",
    "                            ▀▀▀ ",
  ],

  // Logo building blocks
  building: [
    "█",
    "██",
    "██╗",
    "██╗ ",
    "██╗  ",
    "██╗  █",
    "██╗  ██",
    "██╗  ██╗",
    "██╗  ██╗ ",
    "██╗  ██╗  ",
    "██╗  ██╗  █",
    "██╗  ██╗  ██",
    "██╗  ██╗  ██╗",
  ],
};

// SVG-inspired gradient colors (yellow to green)
const GRADIENT_COLORS = [
  colors.yellow, // #FFD600
  colors.yellow, // #E9E201
  (text: string) => colors.yellow(text), // #E0E601
  (text: string) => colors.green(text), // #D6EB01
  (text: string) => colors.green(text), // #D2ED01
  colors.green, // #CEEF01
  colors.green, // #C0F601
  colors.cyan, // #ADFF00
];

// Utility function for delays
function sleep(ms: number): Promise<void> {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

/**
 * Animated logo that progressively draws like SVG path animation
 */
export async function animatedSVGLogo(
  options: {
    speed?: number;
    useGradient?: boolean;
    showSubtitle?: boolean;
  } = {},
): Promise<void> {
  const { speed = 150, useGradient = true, showSubtitle = true } = options;

  // Clear screen
  process.stdout.write("\x1Bc");

  console.log("\n".repeat(3));

  // Phase 1: Build letter by letter
  const frames = [
    UIX_LOGO_FRAMES.frame1,
    UIX_LOGO_FRAMES.frame2,
    UIX_LOGO_FRAMES.frame3,
  ];

  for (let i = 0; i < frames.length; i++) {
    process.stdout.write("\x1Bc");
    console.log("\n".repeat(2));

    const frame = frames[i];
    if (!frame) continue;

    if (useGradient) {
      const colorFunc = GRADIENT_COLORS[i] || colors.cyan;
      console.log(colorFunc(frame));
    } else {
      console.log(colors.cyan(frame));
    }

    await sleep(speed * 2);
  }

  // Phase 2: Final stylized version with gradient effect
  await sleep(speed);
  process.stdout.write("\x1Bc");
  console.log("\n".repeat(2));

  // Draw the stylized logo line by line with gradient
  const stylizedLines = UIX_LOGO_FRAMES.stylized;
  for (let i = 0; i < stylizedLines.length; i++) {
    const line = stylizedLines[i];
    if (!line) continue;
    const colorFunc = GRADIENT_COLORS[i] || colors.cyan;
    console.log("    " + colorFunc(line));
    await sleep(speed / 2);
  }

  // Phase 3: Add subtitle with typewriter effect
  if (showSubtitle) {
    await sleep(speed * 2);
    const subtitle = "CLI TOOLKIT";
    console.log("");
    process.stdout.write("    ");

    for (let i = 0; i < subtitle.length; i++) {
      process.stdout.write(colors.dim(colors.cyan(subtitle[i])));
      await sleep(50);
    }
    console.log("");
  }

  // Phase 4: Add some sparkle effects
  await sleep(speed);
  console.log(
    colors.yellow("    ✨ ") +
      colors.white("Ready to build amazing things!") +
      colors.yellow(" ✨"),
  );
  console.log("");
}

/**
 * Typewriter effect for UIX text
 */
export async function typewriterUIXLogo(
  speed: number = 100,
  colorScheme: "gradient" | "mono" | "neon" = "gradient",
): Promise<void> {
  const text = "UIX CLI";
  process.stdout.write("\n    ");

  const colorSchemes = {
    gradient: (char: string, index: number) => {
      const colorArray = [
        colors.yellow,
        colors.green,
        colors.cyan,
        colors.blue,
        colors.magenta,
        colors.red,
        colors.white,
      ];
      const colorFunc = colorArray[index % colorArray.length];
      return colorFunc ? colorFunc(char) : colors.green(char);
    },
    mono: (char: string) => colors.cyan(char),
    neon: (char: string, index: number) => {
      const neonColors = [colors.green, colors.cyan, colors.magenta];
      const colorFunc = neonColors[index % neonColors.length];
      return colorFunc ? colorFunc(char) : colors.green(char);
    },
  };

  const colorFunc = colorSchemes[colorScheme];

  for (let i = 0; i <= text.length; i++) {
    process.stdout.write("\r    ");

    for (let j = 0; j < i; j++) {
      const char = text[j];
      if (char) {
        process.stdout.write(colorFunc(char, j));
      }
    }

    // Blinking cursor
    if (i < text.length) {
      process.stdout.write(colors.white("█"));
    }

    await sleep(speed);
  }

  // Add final effects
  process.stdout.write(" " + colors.yellow("✨"));
  console.log("");
  console.log(colors.dim("    Organization Toolkit"));
  console.log("");
}

/**
 * Matrix-style revealing effect
 */
export async function matrixRevealLogo(duration: number = 2000): Promise<void> {
  const logoLines = [
    "██╗   ██╗██╗██╗  ██╗",
    "██║   ██║██║╚██╗██╔╝",
    "██║   ██║██║ ╚███╔╝ ",
    "██║   ██║██║ ██╔██╗ ",
    "╚██████╔╝██║██╔╝ ██╗",
    " ╚═════╝ ╚═╝╚═╝  ╚═╝",
  ];

  const width = Math.max(...logoLines.map((line) => line.length));
  const height = logoLines.length;
  const matrix: string[][] = [];

  // Initialize matrix with random characters
  for (let row = 0; row < height; row++) {
    matrix[row] = [];
    for (let col = 0; col < width; col++) {
      const matrixRow = matrix[row];
      if (matrixRow) {
        matrixRow[col] = Math.random() > 0.5 ? "█" : "▓";
      }
    }
  }

  const startTime = Date.now();
  let revealProgress = 0;

  while (Date.now() - startTime < duration) {
    process.stdout.write("\x1Bc");
    console.log("\n".repeat(2));

    revealProgress = (Date.now() - startTime) / duration;

    for (let row = 0; row < height; row++) {
      let line = "    ";

      for (let col = 0; col < width; col++) {
        const shouldReveal = Math.random() < revealProgress;
        const originalChar = logoLines[row]?.[col] || " ";

        if (shouldReveal || originalChar === " ") {
          const colorFunc = GRADIENT_COLORS[row] || colors.cyan;
          line += colorFunc(originalChar);
        } else {
          const matrixChar = matrix[row]?.[col] || "█";
          line += colors.dim(colors.green(matrixChar));
        }
      }

      console.log(line);
    }

    await sleep(50);
  }

  // Final clean reveal
  process.stdout.write("\x1Bc");
  console.log("\n".repeat(2));

  logoLines.forEach((line, index) => {
    const colorFunc = GRADIENT_COLORS[index] || colors.cyan;
    console.log("    " + colorFunc(line));
  });

  console.log("");
  console.log(colors.dim("    Organization Toolkit"));
  console.log("");
}

/**
 * Progressive build effect (like drawing SVG paths)
 */
export async function progressiveBuildLogo(speed: number = 100): Promise<void> {
  const finalLogo = [
    "██╗   ██╗██╗██╗  ██╗",
    "██║   ██║██║╚██╗██╔╝",
    "██║   ██║██║ ╚███╔╝ ",
    "██║   ██║██║ ██╔██╗ ",
    "╚██████╔╝██║██╔╝ ██╗",
    " ╚═════╝ ╚═╝╚═╝  ╚═╝",
  ];

  process.stdout.write("\x1Bc");
  console.log("\n".repeat(2));

  // Build character by character from left to right, top to bottom
  const maxLength = Math.max(...finalLogo.map((line) => line.length));

  for (let charIndex = 0; charIndex <= maxLength; charIndex++) {
    process.stdout.write("\x1Bc");
    console.log("\n".repeat(2));

    finalLogo.forEach((line, lineIndex) => {
      const visiblePart = line.substring(0, charIndex);
      const colorFunc = GRADIENT_COLORS[lineIndex] || colors.cyan;
      console.log("    " + colorFunc(visiblePart));
    });

    await sleep(speed);
  }

  // Add subtitle
  await sleep(speed * 2);
  console.log("");
  console.log(colors.dim("    Organization Toolkit"));
  console.log(colors.yellow("    ✨ Ready! ✨"));
  console.log("");
}

/**
 * Main logo animation function with multiple effects
 */
export async function showAnimatedUIXLogo(
  effect: "svg" | "typewriter" | "matrix" | "progressive" = "svg",
  options: any = {},
): Promise<void> {
  switch (effect) {
    case "svg":
      await animatedSVGLogo(options);
      break;
    case "typewriter":
      await typewriterUIXLogo(options.speed, options.colorScheme);
      break;
    case "matrix":
      await matrixRevealLogo(options.duration);
      break;
    case "progressive":
      await progressiveBuildLogo(options.speed);
      break;
    default:
      await animatedSVGLogo(options);
  }
}

// Export static logo for quick use
export const UIX_STATIC_LOGO = `
██╗   ██╗██╗██╗  ██╗
██║   ██║██║╚██╗██╔╝
██║   ██║██║ ╚███╔╝
██║   ██║██║ ██╔██╗
╚██████╔╝██║██╔╝ ██╗
 ╚═════╝ ╚═╝╚═╝  ╚═╝
`;

export function showStaticUIXLogo(
  colorScheme: "gradient" | "mono" = "gradient",
): void {
  if (colorScheme === "gradient") {
    const lines = UIX_STATIC_LOGO.trim().split("\n");
    lines.forEach((line, index) => {
      const colorFunc = GRADIENT_COLORS[index] || colors.cyan;
      console.log(colorFunc(line));
    });
  } else {
    console.log(colors.cyan(UIX_STATIC_LOGO));
  }
}
