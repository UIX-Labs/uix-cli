import colors from "picocolors";

// ASCII Font definitions
const ASCII_FONTS = {
  standard: {
    A: ["  █████  ", " ██   ██ ", " ███████ ", " ██   ██ ", " ██   ██ "],
    B: ["██████  ", "██   ██ ", "██████  ", "██   ██ ", "██████  "],
    C: [" ██████ ", "██      ", "██      ", "██      ", " ██████ "],
    D: ["██████  ", "██   ██ ", "██   ██ ", "██   ██ ", "██████  "],
    E: ["███████ ", "██      ", "█████   ", "██      ", "███████ "],
    F: ["███████ ", "██      ", "█████   ", "██      ", "██      "],
    G: [" ██████ ", "██      ", "██   ██ ", "██   ██ ", " ██████ "],
    H: ["██   ██ ", "██   ██ ", "███████ ", "██   ██ ", "██   ██ "],
    I: ["██ ", "██ ", "██ ", "██ ", "██ "],
    J: ["     ██ ", "     ██ ", "     ██ ", "██   ██ ", " ██████ "],
    K: ["██   ██ ", "██  ██  ", "█████   ", "██  ██  ", "██   ██ "],
    L: ["██      ", "██      ", "██      ", "██      ", "███████ "],
    M: [
      "███    ███ ",
      "████  ████ ",
      "██ ████ ██ ",
      "██  ██  ██ ",
      "██      ██ ",
    ],
    N: ["███    ██ ", "████   ██ ", "██ ██  ██ ", "██  ██ ██ ", "██   ████ "],
    O: [" ██████ ", "██    ██", "██    ██", "██    ██", " ██████ "],
    P: ["██████  ", "██   ██ ", "██████  ", "██      ", "██      "],
    Q: [" ██████ ", "██    ██", "██ ██ ██", "██  ████", " ███████"],
    R: ["██████  ", "██   ██ ", "██████  ", "██   ██ ", "██   ██ "],
    S: [" ███████", "██      ", " ███████", "      ██", "███████ "],
    T: ["████████", "   ██   ", "   ██   ", "   ██   ", "   ██   "],
    U: ["██    ██", "██    ██", "██    ██", "██    ██", " ██████ "],
    V: ["██    ██", "██    ██", "██    ██", " ██  ██ ", "  ████  "],
    W: ["██      ██", "██  ██  ██", "██ ████ ██", "████  ████", "███    ███"],
    X: ["██    ██", " ██  ██ ", "  ████  ", " ██  ██ ", "██    ██"],
    Y: ["██    ██", " ██  ██ ", "  ████  ", "   ██   ", "   ██   "],
    Z: ["███████ ", "    ██  ", "   ██   ", "  ██    ", "███████ "],
    " ": ["   ", "   ", "   ", "   ", "   "],
  },

  block: {
    A: ["███████", "██   ██", "███████", "██   ██", "██   ██"],
    B: ["██████ ", "██   ██", "██████ ", "██   ██", "██████ "],
    C: ["███████", "██     ", "██     ", "██     ", "███████"],
    D: ["██████ ", "██   ██", "██   ██", "██   ██", "██████ "],
    E: ["███████", "██     ", "█████  ", "██     ", "███████"],
    F: ["███████", "██     ", "█████  ", "██     ", "██     "],
    G: ["███████", "██     ", "██  ███", "██   ██", "███████"],
    H: ["██   ██", "██   ██", "███████", "██   ██", "██   ██"],
    I: ["███", " ██", " ██", " ██", "███"],
    J: ["███████", "     ██", "     ██", "██   ██", "███████"],
    K: ["██   ██", "██  ██ ", "█████  ", "██  ██ ", "██   ██"],
    L: ["██     ", "██     ", "██     ", "██     ", "███████"],
    M: ["███ ███", "███████", "██ █ ██", "██   ██", "██   ██"],
    N: ["███  ██", "████ ██", "██ ████", "██  ███", "██   ██"],
    O: ["███████", "██   ██", "██   ██", "██   ██", "███████"],
    P: ["██████ ", "██   ██", "██████ ", "██     ", "██     "],
    Q: ["███████", "██   ██", "██ █ ██", "██  ███", "███████"],
    R: ["██████ ", "██   ██", "██████ ", "██   ██", "██   ██"],
    S: ["███████", "██     ", "███████", "     ██", "███████"],
    T: ["███████", "  ███  ", "  ███  ", "  ███  ", "  ███  "],
    U: ["██   ██", "██   ██", "██   ██", "██   ██", "███████"],
    V: ["██   ██", "██   ██", "██   ██", " █████ ", "  ███  "],
    W: ["██   ██", "██   ██", "██ █ ██", "███████", "███ ███"],
    X: ["██   ██", " █████ ", "  ███  ", " █████ ", "██   ██"],
    Y: ["██   ██", " █████ ", "  ███  ", "  ███  ", "  ███  "],
    Z: ["███████", "    ███", "  ███  ", "███    ", "███████"],
    " ": ["   ", "   ", "   ", "   ", "   "],
  },

  small: {
    A: ["█▀█", "█▀█", "█ █", "▀ █"],
    B: ["█▀▄", "█▀▄", "█▀▄", "█▄▀"],
    C: ["▄▀█", "█  ", "█  ", "▀▄▄"],
    D: ["█▀▄", "█ █", "█ █", "█▄▀"],
    E: ["█▀▀", "█▀▀", "█  ", "▀▀▀"],
    F: ["█▀▀", "█▀▀", "█  ", "▀  "],
    G: ["▄▀█", "█ ▀", "█ █", "▀▄▄"],
    H: ["█ █", "█▀█", "█ █", "▀ ▀"],
    I: ["█", "█", "█", "▀"],
    J: ["  █", "  █", "█ █", "▀▀▀"],
    K: ["█ █", "██ ", "█▀▄", "▀ ▀"],
    L: ["█  ", "█  ", "█  ", "▀▀▀"],
    M: ["█▄█", "███", "█▀█", "▀ ▀"],
    N: ["█▀█", "███", "█▀█", "▀ ▀"],
    O: ["▄▀█", "█ █", "█ █", "▀▄▀"],
    P: ["█▀▄", "█▀▄", "█  ", "▀  "],
    Q: ["▄▀█", "█ █", "█▄█", "▀▄▄"],
    R: ["█▀▄", "█▀▄", "█▀▄", "▀ ▀"],
    S: ["▄▀▀", "▀▀▄", "▄▄▀", "▀▀▀"],
    T: ["▀█▀", " █ ", " █ ", " ▀ "],
    U: ["█ █", "█ █", "█ █", "▀▀▀"],
    V: ["█ █", "█ █", " █ ", " ▀ "],
    W: ["█ █", "█▀█", "███", "▀▄▀"],
    X: ["█ █", " █ ", " █ ", "▀ ▀"],
    Y: ["█ █", " █ ", " █ ", " ▀ "],
    Z: ["▀▀▀", " ▄▀", "▀▄ ", "▀▀▀"],
    " ": [" ", " ", " ", " "],
  },
};

// Box drawing characters
const BOX_CHARS = {
  light: {
    horizontal: "─",
    vertical: "│",
    topLeft: "┌",
    topRight: "┐",
    bottomLeft: "└",
    bottomRight: "┘",
    cross: "┼",
    tDown: "┬",
    tUp: "┴",
    tRight: "├",
    tLeft: "┤",
  },
  heavy: {
    horizontal: "━",
    vertical: "┃",
    topLeft: "┏",
    topRight: "┓",
    bottomLeft: "┗",
    bottomRight: "┛",
    cross: "╋",
    tDown: "┳",
    tUp: "┻",
    tRight: "┣",
    tLeft: "┫",
  },
  double: {
    horizontal: "═",
    vertical: "║",
    topLeft: "╔",
    topRight: "╗",
    bottomLeft: "╚",
    bottomRight: "╝",
    cross: "╬",
    tDown: "╦",
    tUp: "╩",
    tRight: "╠",
    tLeft: "╣",
  },
  rounded: {
    horizontal: "─",
    vertical: "│",
    topLeft: "╭",
    topRight: "╮",
    bottomLeft: "╰",
    bottomRight: "╯",
    cross: "┼",
    tDown: "┬",
    tUp: "┴",
    tRight: "├",
    tLeft: "┤",
  },
};

export interface AsciiOptions {
  font?: keyof typeof ASCII_FONTS;
  spacing?: number;
  padding?: number;
  borderStyle?: keyof typeof BOX_CHARS;
  addBorder?: boolean;
  colorize?: boolean;
  colorScheme?: "rainbow" | "gradient" | "mono";
}

export class AsciiGenerator {
  /**
   * Convert text to ASCII art
   */
  static textToAscii(text: string, options: AsciiOptions = {}): string {
    const {
      font = "standard",
      spacing = 1,
      padding = 1,
      addBorder = false,
      borderStyle = "light",
    } = options;

    const chars = text.toUpperCase().split("");
    const fontData = ASCII_FONTS[font];

    if (!fontData) {
      throw new Error(`Font "${font}" not found`);
    }

    // Get the height of the font (assuming all characters have the same height)
    const height = fontData.A.length;
    const lines: string[] = new Array(height).fill("");

    // Build each line of the ASCII art
    for (let lineIndex = 0; lineIndex < height; lineIndex++) {
      for (let charIndex = 0; charIndex < chars.length; charIndex++) {
        const char = chars[charIndex];
        const charAscii =
          fontData[char as keyof typeof fontData] || fontData[" "];

        const currentLine = lines[lineIndex];
        const charLine = charAscii[lineIndex];
        if (currentLine !== undefined && charLine !== undefined) {
          lines[lineIndex] = currentLine + charLine;
        }

        // Add spacing between characters (except for the last one)
        if (charIndex < chars.length - 1) {
          lines[lineIndex] += " ".repeat(spacing);
        }
      }
    }

    let result = lines.join("\n");

    // Add padding
    if (padding > 0) {
      const paddingLines = "\n".repeat(padding);
      result = paddingLines + result + paddingLines;
    }

    // Add border
    if (addBorder) {
      result = this.addBorder(result, borderStyle);
    }

    return result;
  }

  /**
   * Add border around ASCII text
   */
  static addBorder(
    text: string,
    style: keyof typeof BOX_CHARS = "light",
  ): string {
    const lines = text.split("\n");
    const chars = BOX_CHARS[style];
    const maxLength = Math.max(
      ...lines.map((line) => this.getDisplayLength(line)),
    );

    const topBorder =
      chars.topLeft + chars.horizontal.repeat(maxLength + 2) + chars.topRight;
    const bottomBorder =
      chars.bottomLeft +
      chars.horizontal.repeat(maxLength + 2) +
      chars.bottomRight;

    const borderedLines = [topBorder];

    lines.forEach((line) => {
      const padding = " ".repeat(maxLength - this.getDisplayLength(line));
      borderedLines.push(
        `${chars.vertical} ${line}${padding} ${chars.vertical}`,
      );
    });

    borderedLines.push(bottomBorder);

    return borderedLines.join("\n");
  }

  /**
   * Create a company logo with ASCII art
   */
  static createCompanyLogo(
    companyName: string,
    options: AsciiOptions = {},
  ): string {
    const {
      font = "standard",
      addBorder = true,
      borderStyle = "double",
      padding = 1,
    } = options;

    let logo = this.textToAscii(companyName, {
      font,
      spacing: 1,
      padding,
      addBorder,
      borderStyle,
    });

    // Add subtitle
    const subtitle = "CLI TOOLKIT";
    const subtitleAscii = this.textToAscii(subtitle, {
      font: "small",
      spacing: 1,
      padding: 0,
      addBorder: false,
    });

    // Center the subtitle
    const logoLines = logo.split("\n");
    const logoWidth = Math.max(
      ...logoLines.map((line) => this.getDisplayLength(line)),
    );
    const subtitleLines = subtitleAscii.split("\n");

    const centeredSubtitle = subtitleLines
      .map((line) => {
        const padding = Math.max(
          0,
          Math.floor((logoWidth - this.getDisplayLength(line)) / 2),
        );
        return " ".repeat(padding) + line;
      })
      .join("\n");

    return logo + "\n\n" + centeredSubtitle;
  }

  /**
   * Create a banner with text
   */
  static createBanner(
    text: string,
    options: {
      width?: number;
      style?: keyof typeof BOX_CHARS;
      padding?: number;
      align?: "left" | "center" | "right";
    } = {},
  ): string {
    const {
      width = 50,
      style = "light",
      padding = 1,
      align = "center",
    } = options;

    const chars = BOX_CHARS[style];
    const lines = text.split("\n");
    const contentWidth = width - 4; // Account for borders and padding

    const topBorder =
      chars.topLeft + chars.horizontal.repeat(width - 2) + chars.topRight;
    const bottomBorder =
      chars.bottomLeft + chars.horizontal.repeat(width - 2) + chars.bottomRight;

    const result: string[] = [topBorder];

    // Add top padding
    for (let i = 0; i < padding; i++) {
      result.push(chars.vertical + " ".repeat(width - 2) + chars.vertical);
    }

    // Add content lines
    lines.forEach((line) => {
      let alignedLine = "";
      const lineLength = this.getDisplayLength(line);

      if (lineLength > contentWidth) {
        alignedLine = line.substring(0, contentWidth);
      } else {
        const remainingSpace = contentWidth - lineLength;

        switch (align) {
          case "left":
            alignedLine = line + " ".repeat(remainingSpace);
            break;
          case "right":
            alignedLine = " ".repeat(remainingSpace) + line;
            break;
          case "center":
          default:
            const leftPad = Math.floor(remainingSpace / 2);
            const rightPad = remainingSpace - leftPad;
            alignedLine = " ".repeat(leftPad) + line + " ".repeat(rightPad);
            break;
        }
      }

      result.push(`${chars.vertical} ${alignedLine} ${chars.vertical}`);
    });

    // Add bottom padding
    for (let i = 0; i < padding; i++) {
      result.push(chars.vertical + " ".repeat(width - 2) + chars.vertical);
    }

    result.push(bottomBorder);

    return result.join("\n");
  }

  /**
   * Create colorized ASCII text
   */
  static colorizeText(
    text: string,
    scheme: "rainbow" | "gradient" | "fire" | "ocean" = "rainbow",
  ): string {
    const lines = text.split("\n");

    const colorSchemes = {
      rainbow: [
        colors.red,
        colors.yellow,
        colors.green,
        colors.cyan,
        colors.blue,
        colors.magenta,
      ],
      gradient: [colors.blue, colors.cyan, colors.green, colors.yellow],
      fire: [colors.red, colors.yellow, colors.white],
      ocean: [colors.blue, colors.cyan, colors.white],
    };

    const colorFuncs = colorSchemes[scheme];

    return lines
      .map((line, lineIndex) => {
        const colorIndex = lineIndex % colorFuncs.length;
        const colorFunc = colorFuncs[colorIndex];
        return colorFunc ? colorFunc(line) : line;
      })
      .join("\n");
  }

  /**
   * Generate a progress bar in ASCII
   */
  static createProgressBar(
    progress: number,
    options: {
      width?: number;
      filled?: string;
      empty?: string;
      brackets?: [string, string];
    } = {},
  ): string {
    const {
      width = 20,
      filled = "█",
      empty = "░",
      brackets = ["[", "]"],
    } = options;

    const filledWidth = Math.round((progress / 100) * width);
    const emptyWidth = width - filledWidth;

    const filledPart = filled.repeat(filledWidth);
    const emptyPart = empty.repeat(emptyWidth);

    return `${brackets[0]}${filledPart}${emptyPart}${brackets[1]} ${progress}%`;
  }

  /**
   * Create ASCII table
   */
  static createTable(
    headers: string[],
    rows: string[][],
    options: {
      style?: keyof typeof BOX_CHARS;
      padding?: number;
      align?: "left" | "center" | "right";
    } = {},
  ): string {
    const { style = "light", padding = 1, align = "left" } = options;
    const chars = BOX_CHARS[style];

    // Calculate column widths
    const columnWidths = headers.map((header, index) => {
      const headerWidth = this.getDisplayLength(header);
      const maxRowWidth = Math.max(
        ...rows.map((row) =>
          row[index] ? this.getDisplayLength(row[index]) : 0,
        ),
      );
      return Math.max(headerWidth, maxRowWidth) + padding * 2;
    });

    // Create separator line
    const createSeparator = (left: string, middle: string, right: string) => {
      return (
        left +
        columnWidths
          .map((width) => chars.horizontal.repeat(width))
          .join(middle) +
        right
      );
    };

    // Format cell content
    const formatCell = (content: string, width: number) => {
      const contentWidth = width - padding * 2;
      let formatted =
        content.length > contentWidth
          ? content.substring(0, contentWidth)
          : content;

      const remainingSpace = contentWidth - this.getDisplayLength(formatted);

      switch (align) {
        case "center":
          const leftPad = Math.floor(remainingSpace / 2);
          const rightPad = remainingSpace - leftPad;
          formatted = " ".repeat(leftPad) + formatted + " ".repeat(rightPad);
          break;
        case "right":
          formatted = " ".repeat(remainingSpace) + formatted;
          break;
        default: // left
          formatted = formatted + " ".repeat(remainingSpace);
      }

      return " ".repeat(padding) + formatted + " ".repeat(padding);
    };

    const result: string[] = [];

    // Top border
    result.push(createSeparator(chars.topLeft, chars.tDown, chars.topRight));

    // Headers
    const headerRow =
      chars.vertical +
      headers
        .map((header, index) => formatCell(header, columnWidths[index] || 0))
        .join(chars.vertical) +
      chars.vertical;
    result.push(headerRow);

    // Header separator
    result.push(createSeparator(chars.tRight, chars.cross, chars.tLeft));

    // Data rows
    rows.forEach((row) => {
      const dataRow =
        chars.vertical +
        headers
          .map((_, index) =>
            formatCell(row[index] || "", columnWidths[index] || 0),
          )
          .join(chars.vertical) +
        chars.vertical;
      result.push(dataRow);
    });

    // Bottom border
    result.push(
      createSeparator(chars.bottomLeft, chars.tUp, chars.bottomRight),
    );

    return result.join("\n");
  }

  /**
   * Get display length of text (accounting for ANSI color codes)
   */
  private static getDisplayLength(text: string): number {
    return text.replace(/\x1b\[[0-9;]*m/g, "").length;
  }

  /**
   * Simple image to ASCII converter (for small images/icons)
   */
  static simpleImageToAscii(
    imageData: number[][], // 2D array of grayscale values (0-255)
    options: {
      chars?: string;
      width?: number;
      height?: number;
    } = {},
  ): string {
    const {
      chars = " .:-=+*#%@",
      width = imageData[0]?.length || 10,
      height = imageData.length || 10,
    } = options;

    const result: string[] = [];

    for (let y = 0; y < height; y++) {
      let line = "";
      for (let x = 0; x < width; x++) {
        const grayValue = imageData[y]?.[x] || 0;
        const charIndex = Math.floor((grayValue / 255) * (chars.length - 1));
        line += chars[charIndex];
      }
      result.push(line);
    }

    return result.join("\n");
  }
}

// Helper function to generate ASCII art for common shapes
export const AsciiShapes = {
  diamond: (size: number = 5): string => {
    const result: string[] = [];

    // Top half (including middle)
    for (let i = 0; i < size; i++) {
      const spaces = " ".repeat(size - i - 1);
      const stars = "*".repeat(2 * i + 1);
      result.push(spaces + stars);
    }

    // Bottom half
    for (let i = size - 2; i >= 0; i--) {
      const spaces = " ".repeat(size - i - 1);
      const stars = "*".repeat(2 * i + 1);
      result.push(spaces + stars);
    }

    return result.join("\n");
  },

  triangle: (size: number = 5): string => {
    const result: string[] = [];

    for (let i = 0; i < size; i++) {
      const spaces = " ".repeat(size - i - 1);
      const stars = "*".repeat(2 * i + 1);
      result.push(spaces + stars);
    }

    return result.join("\n");
  },

  rectangle: (
    width: number = 10,
    height: number = 5,
    fill: boolean = false,
  ): string => {
    const result: string[] = [];

    for (let i = 0; i < height; i++) {
      if (i === 0 || i === height - 1) {
        // Top and bottom borders
        result.push("*".repeat(width));
      } else {
        // Middle rows
        if (fill) {
          result.push("*".repeat(width));
        } else {
          result.push("*" + " ".repeat(width - 2) + "*");
        }
      }
    }

    return result.join("\n");
  },
};

// Export default instance
export default AsciiGenerator;
