import colors from "picocolors";

// Static ASCII Art Logos
const ASCII_LOGOS = {
  // Large company logo
  large: `
██╗   ██╗██╗██╗  ██╗
██║   ██║██║╚██╗██╔╝
██║   ██║██║ ╚███╔╝
██║   ██║██║ ██╔██╗
╚██████╔╝██║██╔╝ ██╗
 ╚═════╝ ╚═╝╚═╝  ╚═╝
`,

  // Medium company logo
  medium: `
┌─┐ ┬┌─┐┌─┐
├─┘ │├─┘├─┤
└─┘ ┴└─┘┴ ┴
`,

  // Small/minimal logo
  small: `
██╗   ██╗██╗██╗  ██╗
██║   ██║██║╚██╗██╔╝
╚██████╔╝██║ ╚███╔╝
 ╚═════╝ ╚═╝  ╚═╝
`,

  // Alternative stylized logo
  stylized: `
    ▄██████▄   ██████████   ██████████
   ███    ███  ███    ███   ███    ███
   ███    ███  ███    ███   ███    ███
   ███    ███  ███    ███   ███    ███
   ███    ███  ███    ███   ███    ███
   ███    ███  ███    ███   ███    ███
    ▀██████▀   ██████████   ██████████
`,

  // Blocky style
  blocky: `
████████╗██╗  ██╗███████╗
╚══██╔══╝██║  ██║██╔════╝
   ██║   ███████║█████╗
   ██║   ██╔══██║██╔══╝
   ██║   ██║  ██║███████╗
   ╚═╝   ╚═╝  ╚═╝╚══════╝
`,

  // 3D effect
  threeD: `
███╗   ███╗██╗   ██╗     ██████╗ ██████╗  ██████╗
████╗ ████║╚██╗ ██╔╝    ██╔═══██╗██╔══██╗██╔════╝
██╔████╔██║ ╚████╔╝     ██║   ██║██████╔╝██║  ███╗
██║╚██╔╝██║  ╚██╔╝      ██║   ██║██╔══██╗██║   ██║
██║ ╚═╝ ██║   ██║       ╚██████╔╝██║  ██║╚██████╔╝
╚═╝     ╚═╝   ╚═╝        ╚═════╝ ╚═╝  ╚═╝ ╚═════╝
`,

  // Minimalist
  minimal: `
┬ ┬┬─┐  ┌─┐┌┐┌┌─┐
│ │├┬┘  │ ││││├┤
└─┘┴└─  └─┘┘└┘└─┘
`,
};

// Color schemes
const COLOR_SCHEMES = {
  blue: {
    primary: colors.blue,
    secondary: colors.cyan,
    accent: colors.white,
  },
  gradient: {
    primary: colors.magenta,
    secondary: colors.blue,
    accent: colors.cyan,
  },
  corporate: {
    primary: colors.gray,
    secondary: colors.white,
    accent: colors.yellow,
  },
  neon: {
    primary: colors.green,
    secondary: colors.cyan,
    accent: colors.magenta,
  },
  sunset: {
    primary: colors.red,
    secondary: colors.yellow,
    accent: colors.white,
  },
};

// Logo display functions
export async function displayLogo(
  style: keyof typeof ASCII_LOGOS = "large",
  colorScheme: keyof typeof COLOR_SCHEMES = "blue",
  animated: boolean = false,
): Promise<void> {
  const logo = ASCII_LOGOS[style];
  const colors = COLOR_SCHEMES[colorScheme];

  if (animated) {
    await animatedLogo(logo, colors);
  } else {
    console.log(colors.primary(logo));
  }
}

// Animated logo display
async function animatedLogo(logo: string, colorScheme: any): Promise<void> {
  const lines = logo.split("\n").filter((line) => line.trim());

  // Clear screen
  process.stdout.write("\x1Bc");

  // Animate line by line
  for (let i = 0; i < lines.length; i++) {
    process.stdout.write("\n" + colorScheme.primary(lines[i]));
    await sleep(100);
  }

  // Add some sparkle effects
  await sleep(300);
  process.stdout.write(
    colorScheme.accent("\n    ✨ Welcome to your CLI! ✨\n"),
  );
}

// Typewriter animation
export async function typewriterLogo(
  text: string = "UIX CLI",
  speed: number = 100,
  colorScheme: keyof typeof COLOR_SCHEMES = "gradient",
): Promise<void> {
  const colors = COLOR_SCHEMES[colorScheme];
  process.stdout.write("\n");

  for (let i = 0; i <= text.length; i++) {
    process.stdout.write(
      "\r" +
        colors.primary("    ") +
        colors.primary(text.slice(0, i)) +
        colors.accent("█"),
    );
    await sleep(speed);
  }

  // Remove cursor
  process.stdout.write(
    "\r" + colors.primary("    ") + colors.primary(text) + colors.accent(" ✨"),
  );
  console.log("\n");
}

// Matrix-style falling effect
export async function matrixLogo(
  duration: number = 2000,
  colorScheme: keyof typeof COLOR_SCHEMES = "neon",
): Promise<void> {
  const colors = COLOR_SCHEMES[colorScheme];
  const chars = "01UIX CLI";
  const width = 40;
  const height = 8;

  const startTime = Date.now();

  while (Date.now() - startTime < duration) {
    process.stdout.write("\x1Bc"); // Clear screen

    for (let row = 0; row < height; row++) {
      let line = "";
      for (let col = 0; col < width; col++) {
        const char = chars[Math.floor(Math.random() * chars.length)];
        if (Math.random() > 0.7) {
          line += colors.primary(char);
        } else {
          line += colors.secondary("█");
        }
      }
      console.log(line);
    }

    await sleep(100);
  }

  // Final logo reveal
  process.stdout.write("\x1Bc");
  const finalLogo = ASCII_LOGOS.medium;
  console.log(colors.primary(finalLogo));
  console.log(colors.accent("    ✨ Matrix effect complete! ✨\n"));
}

// Pulsing logo animation
export async function pulsingLogo(
  cycles: number = 3,
  colorScheme: keyof typeof COLOR_SCHEMES = "sunset",
): Promise<void> {
  const colors = COLOR_SCHEMES[colorScheme];
  const logo = ASCII_LOGOS.small;

  for (let cycle = 0; cycle < cycles; cycle++) {
    // Fade in
    const fadeSteps = 5;
    for (let step = 0; step <= fadeSteps; step++) {
      process.stdout.write("\x1Bc");
      const opacity = step / fadeSteps;

      if (opacity < 0.3) {
        console.log(colors.secondary(logo));
      } else if (opacity < 0.7) {
        console.log(colors.primary(logo));
      } else {
        console.log(colors.accent(logo));
      }

      await sleep(200);
    }

    // Fade out
    for (let step = fadeSteps; step >= 0; step--) {
      process.stdout.write("\x1Bc");
      const opacity = step / fadeSteps;

      if (opacity < 0.3) {
        console.log(colors.secondary(logo));
      } else if (opacity < 0.7) {
        console.log(colors.primary(logo));
      } else {
        console.log(colors.accent(logo));
      }

      await sleep(200);
    }
  }

  // Final display
  console.log(colors.primary(logo));
  console.log(colors.accent("    ✨ Ready to go! ✨\n"));
}

// Sliding logo animation
export async function slidingLogo(
  direction: "left" | "right" = "right",
  colorScheme: keyof typeof COLOR_SCHEMES = "blue",
): Promise<void> {
  const colors = COLOR_SCHEMES[colorScheme];
  const logo = ASCII_LOGOS.medium;
  const lines = logo.split("\n").filter((line) => line.trim());
  const maxWidth = Math.max(...lines.map((line) => line.length));
  const slideDistance = maxWidth + 10;

  for (
    let pos = direction === "right" ? -slideDistance : slideDistance;
    direction === "right" ? pos <= 0 : pos >= 0;
    pos += direction === "right" ? 2 : -2
  ) {
    process.stdout.write("\x1Bc");

    lines.forEach((line) => {
      const spaces = " ".repeat(Math.max(0, Math.abs(pos)));
      if (direction === "right") {
        console.log(spaces + colors.primary(line));
      } else {
        console.log(colors.primary(line) + spaces);
      }
    });

    await sleep(50);
  }

  console.log(colors.accent("\n    ✨ Sliding complete! ✨\n"));
}

// Rainbow logo effect
export async function rainbowLogo(
  logo: keyof typeof ASCII_LOGOS = "large",
  speed: number = 200,
): Promise<void> {
  const logoText = ASCII_LOGOS[logo];
  const lines = logoText.split("\n").filter((line) => line.trim());
  const colorFunctions = [
    colors.red,
    colors.yellow,
    colors.green,
    colors.cyan,
    colors.blue,
    colors.magenta,
  ];

  for (let shift = 0; shift < colorFunctions.length * 2; shift++) {
    process.stdout.write("\x1Bc");

    lines.forEach((line, lineIndex) => {
      const colorIndex = (lineIndex + shift) % colorFunctions.length;
      const colorFunc = colorFunctions[colorIndex] || colors.white;
      console.log(colorFunc(line));
    });

    await sleep(speed);
  }

  console.log(colors.white("\n    ✨ Rainbow magic! ✨\n"));
}

// Custom company logo builder
export function createCustomLogo(
  companyName: string,
  style: "box" | "underline" | "banner" = "box",
): string {
  const name = companyName.toUpperCase();

  switch (style) {
    case "box":
      const topBottom = "═".repeat(name.length + 4);
      return `
╔${topBottom}╗
║  ${name}  ║
╚${topBottom}╝
`;

    case "underline":
      const underline = "═".repeat(name.length);
      return `
${name}
${underline}
CLI Tool
`;

    case "banner":
      const border = "█".repeat(name.length + 4);
      return `
${border}
██ ${name} ██
${border}
`;

    default:
      return name;
  }
}

// Utility function for delays
function sleep(ms: number): Promise<void> {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

// Main logo display function with all options
export async function showBrandedLogo(options: {
  style?: keyof typeof ASCII_LOGOS;
  animation?: "none" | "typewriter" | "matrix" | "pulse" | "slide" | "rainbow";
  colorScheme?: keyof typeof COLOR_SCHEMES;
  customText?: string;
  speed?: number;
}): Promise<void> {
  const {
    style = "large",
    animation = "none",
    colorScheme = "blue",
    customText,
    speed = 100,
  } = options;

  if (customText) {
    console.log(
      COLOR_SCHEMES[colorScheme].primary(createCustomLogo(customText, "box")),
    );
    return;
  }

  switch (animation) {
    case "typewriter":
      await typewriterLogo("UIX CLI ✨", speed, colorScheme);
      break;
    case "matrix":
      await matrixLogo(2000, colorScheme);
      break;
    case "pulse":
      await pulsingLogo(2, colorScheme);
      break;
    case "slide":
      await slidingLogo("right", colorScheme);
      break;
    case "rainbow":
      await rainbowLogo(style, speed);
      break;
    default:
      await displayLogo(style, colorScheme, false);
  }
}
