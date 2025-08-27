import * as clack from "@clack/prompts";
import colors from "picocolors";
import AsciiGenerator, {
  AsciiOptions,
  AsciiShapes,
} from "../utils/ascii-generator";
import * as fs from "fs-extra";
import * as path from "path";

export async function generateLogoCommand(): Promise<void> {
  clack.intro(colors.inverse(" ASCII Logo Generator "));

  try {
    // Get company name
    const companyName = await clack.text({
      message: "Enter your company name:",
      placeholder: "ACME Corp",
      validate: (value) => {
        if (!value) return "Company name is required!";
        if (value.length > 20) return "Name too long (max 20 characters)!";
        if (!/^[a-zA-Z0-9\s]+$/.test(value))
          return "Only letters, numbers, and spaces allowed!";
        return;
      },
    });

    if (clack.isCancel(companyName)) {
      clack.cancel("Operation cancelled.");
      return;
    }

    // Choose what to generate
    const generateType = await clack.select({
      message: "What would you like to generate?",
      options: [
        {
          value: "preview",
          label: "👀 Preview Different Styles",
          hint: "See your logo in various fonts",
        },
        {
          value: "custom",
          label: "🎨 Create Custom Logo",
          hint: "Customize font, colors, and borders",
        },
        {
          value: "banner",
          label: "📋 Create Banner",
          hint: "Generate a bordered banner",
        },
        {
          value: "shapes",
          label: "🔷 ASCII Shapes",
          hint: "Generate geometric shapes",
        },
        {
          value: "save",
          label: "💾 Save to File",
          hint: "Generate and save logo code",
        },
      ],
    });

    if (clack.isCancel(generateType)) {
      clack.cancel("Operation cancelled.");
      return;
    }

    switch (generateType) {
      case "preview":
        await showStylePreviews(companyName as string);
        break;
      case "custom":
        await createCustomLogo(companyName as string);
        break;
      case "banner":
        await createBanner(companyName as string);
        break;
      case "shapes":
        await generateShapes();
        break;
      case "save":
        await saveLogoToFile(companyName as string);
        break;
    }

    clack.outro(colors.green("ASCII art generation complete! ✨"));
  } catch (error) {
    clack.log.error(
      colors.red(
        `Error: ${error instanceof Error ? error.message : "Unknown error"}`,
      ),
    );
    clack.outro(colors.red("Logo generation failed."));
  }
}

async function showStylePreviews(companyName: string): Promise<void> {
  clack.log.step("Generating previews...");

  const fonts = ["standard", "block", "small"] as const;

  for (const font of fonts) {
    try {
      const ascii = AsciiGenerator.textToAscii(companyName, { font });

      console.log(
        "\n" + colors.bold(colors.cyan(`=== ${font.toUpperCase()} FONT ===`)),
      );
      console.log(colors.blue(ascii));
      console.log(colors.dim("─".repeat(50)));
    } catch (error) {
      clack.log.warn(colors.yellow(`Could not generate ${font} font preview`));
    }
  }

  // Show with borders
  console.log("\n" + colors.bold(colors.magenta("=== WITH BORDERS ===")));
  try {
    const borderedAscii = AsciiGenerator.textToAscii(companyName, {
      font: "standard",
      addBorder: true,
      borderStyle: "double",
    });
    console.log(colors.green(borderedAscii));
  } catch (error) {
    clack.log.warn(colors.yellow("Could not generate bordered preview"));
  }

  // Show colorized
  console.log("\n" + colors.bold(colors.yellow("=== COLORIZED ===")));
  try {
    const colorAscii = AsciiGenerator.textToAscii(companyName, {
      font: "block",
    });
    console.log(AsciiGenerator.colorizeText(colorAscii, "rainbow"));
  } catch (error) {
    clack.log.warn(colors.yellow("Could not generate colorized preview"));
  }
}

async function createCustomLogo(companyName: string): Promise<void> {
  // Font selection
  const font = await clack.select({
    message: "Choose a font:",
    options: [
      { value: "standard", label: "Standard", hint: "Classic ASCII font" },
      { value: "block", label: "Block", hint: "Bold block letters" },
      { value: "small", label: "Small", hint: "Compact characters" },
    ],
  });

  if (clack.isCancel(font)) return;

  // Border options
  const addBorder = await clack.confirm({
    message: "Add border around the logo?",
  });

  if (clack.isCancel(addBorder)) return;

  let borderStyle: "light" | "heavy" | "double" | "rounded" = "light";
  if (addBorder) {
    const borderChoice = await clack.select({
      message: "Choose border style:",
      options: [
        { value: "light", label: "┌─┐ Light", hint: "Thin lines" },
        { value: "heavy", label: "┏━┓ Heavy", hint: "Thick lines" },
        { value: "double", label: "╔═╗ Double", hint: "Double lines" },
        { value: "rounded", label: "╭─╮ Rounded", hint: "Rounded corners" },
      ],
    });

    if (clack.isCancel(borderChoice)) return;
    borderStyle = borderChoice as typeof borderStyle;
  }

  // Color scheme
  const colorScheme = await clack.select({
    message: "Choose color scheme:",
    options: [
      { value: "none", label: "⚪ None", hint: "No colors" },
      { value: "rainbow", label: "🌈 Rainbow", hint: "Multi-colored" },
      { value: "gradient", label: "🔵 Gradient", hint: "Blue to green" },
      { value: "fire", label: "🔥 Fire", hint: "Red to yellow" },
      { value: "ocean", label: "🌊 Ocean", hint: "Blue to white" },
    ],
  });

  if (clack.isCancel(colorScheme)) return;

  // Generate the logo
  const spinner = clack.spinner();
  spinner.start("Generating your custom logo...");

  try {
    const options: AsciiOptions = {
      font: font as keyof typeof font,
      addBorder,
      borderStyle,
      padding: 1,
    };

    let ascii = AsciiGenerator.textToAscii(companyName, options);

    // Apply colors if selected
    if (colorScheme !== "none") {
      ascii = AsciiGenerator.colorizeText(ascii, colorScheme as any);
    }

    spinner.stop("Logo generated successfully!");

    console.log("\n" + colors.bold("🎨 Your Custom Logo:"));
    console.log(ascii);

    // Option to copy to clipboard or save
    const nextAction = await clack.select({
      message: "What would you like to do with this logo?",
      options: [
        { value: "copy", label: "📋 Show Code", hint: "Display code to copy" },
        {
          value: "save",
          label: "💾 Save to File",
          hint: "Save as TypeScript code",
        },
        { value: "done", label: "✅ Done", hint: "Finish here" },
      ],
    });

    if (clack.isCancel(nextAction)) return;

    switch (nextAction) {
      case "copy":
        await showLogoCode(ascii, companyName);
        break;
      case "save":
        await saveGeneratedLogo(ascii, companyName);
        break;
    }
  } catch (error) {
    spinner.stop("Failed to generate logo");
    throw error;
  }
}

async function createBanner(companyName: string): Promise<void> {
  const width = await clack.text({
    message: "Enter banner width (characters):",
    placeholder: "50",
    validate: (value) => {
      const num = parseInt(value);
      if (isNaN(num) || num < 20 || num > 100) {
        return "Width must be between 20 and 100!";
      }
      return;
    },
  });

  if (clack.isCancel(width)) return;

  const style = await clack.select({
    message: "Choose border style:",
    options: [
      { value: "light", label: "┌─┐ Light" },
      { value: "heavy", label: "┏━┓ Heavy" },
      { value: "double", label: "╔═╗ Double" },
      { value: "rounded", label: "╭─╮ Rounded" },
    ],
  });

  if (clack.isCancel(style)) return;

  const align = await clack.select({
    message: "Text alignment:",
    options: [
      { value: "center", label: "Center" },
      { value: "left", label: "Left" },
      { value: "right", label: "Right" },
    ],
  });

  if (clack.isCancel(align)) return;

  const banner = AsciiGenerator.createBanner(companyName, {
    width: parseInt(width as string),
    style: style as any,
    align: align as any,
    padding: 2,
  });

  console.log("\n" + colors.bold("📋 Your Banner:"));
  console.log(colors.cyan(banner));
}

async function generateShapes(): Promise<void> {
  const shape = await clack.select({
    message: "Choose a shape:",
    options: [
      { value: "diamond", label: "💎 Diamond" },
      { value: "triangle", label: "🔺 Triangle" },
      { value: "rectangle", label: "▭ Rectangle" },
    ],
  });

  if (clack.isCancel(shape)) return;

  const size = await clack.text({
    message: "Enter size (5-20):",
    placeholder: "7",
    validate: (value) => {
      const num = parseInt(value);
      if (isNaN(num) || num < 5 || num > 20) {
        return "Size must be between 5 and 20!";
      }
      return;
    },
  });

  if (clack.isCancel(size)) return;

  const sizeNum = parseInt(size as string);
  let ascii: string;

  switch (shape) {
    case "diamond":
      ascii = AsciiShapes.diamond(sizeNum);
      break;
    case "triangle":
      ascii = AsciiShapes.triangle(sizeNum);
      break;
    case "rectangle":
      ascii = AsciiShapes.rectangle(sizeNum, Math.floor(sizeNum / 2));
      break;
    default:
      ascii = AsciiShapes.diamond(sizeNum);
  }

  console.log("\n" + colors.bold(`🔷 Your ${shape}:`));
  console.log(colors.green(ascii));
}

async function saveLogoToFile(companyName: string): Promise<void> {
  const font = await clack.select({
    message: "Choose font for saved logo:",
    options: [
      { value: "standard", label: "Standard" },
      { value: "block", label: "Block" },
      { value: "small", label: "Small" },
    ],
  });

  if (clack.isCancel(font)) return;

  const spinner = clack.spinner();
  spinner.start("Generating and saving logo...");

  try {
    const ascii = AsciiGenerator.textToAscii(companyName, {
      font: font as any,
      addBorder: true,
      borderStyle: "double",
    });

    await saveGeneratedLogo(ascii, companyName);
    spinner.stop("Logo saved successfully!");
  } catch (error) {
    spinner.stop("Failed to save logo");
    throw error;
  }
}

async function showLogoCode(ascii: string, companyName: string): Promise<void> {
  const logoConstant = `const ${companyName.toUpperCase().replace(/\s+/g, "_")}_LOGO = \`${ascii}\`;`;

  console.log("\n" + colors.bold("📋 Copy this code:"));
  console.log(colors.dim("─".repeat(50)));
  console.log(colors.yellow(logoConstant));
  console.log(colors.dim("─".repeat(50)));

  clack.log.info("Add this to your src/utils/logo.ts file!");
}

async function saveGeneratedLogo(
  ascii: string,
  companyName: string,
): Promise<void> {
  const logoName = companyName.toUpperCase().replace(/\s+/g, "_");
  const fileName = `${companyName.toLowerCase().replace(/\s+/g, "-")}-logo.ts`;

  const logoCode = `// Generated ASCII logo for ${companyName}
import colors from 'picocolors';

export const ${logoName}_LOGO = \`${ascii}\`;

export function show${logoName.charAt(0) + logoName.slice(1).toLowerCase()}Logo(colorScheme: 'blue' | 'green' | 'red' | 'default' = 'default'): void {
  const colorFunctions = {
    blue: colors.blue,
    green: colors.green,
    red: colors.red,
    default: (text: string) => text
  };

  console.log(colorFunctions[colorScheme](${logoName}_LOGO));
}

export function animate${logoName.charAt(0) + logoName.slice(1).toLowerCase()}Logo(): Promise<void> {
  return new Promise((resolve) => {
    const lines = ${logoName}_LOGO.split('\\n');
    let index = 0;

    const interval = setInterval(() => {
      if (index < lines.length) {
        console.log(colors.cyan(lines[index]));
        index++;
      } else {
        clearInterval(interval);
        resolve();
      }
    }, 100);
  });
}
`;

  const filePath = path.join(process.cwd(), "src", "utils", fileName);
  await fs.ensureDir(path.dirname(filePath));
  await fs.writeFile(filePath, logoCode);

  clack.log.success(`Logo saved to: ${colors.cyan(fileName)}`);
  clack.log.info("Import and use in your CLI:");
  clack.log.info(
    colors.dim(
      `import { show${logoName.charAt(0) + logoName.slice(1).toLowerCase()}Logo } from './utils/${fileName.replace(".ts", "")}';`,
    ),
  );
}
