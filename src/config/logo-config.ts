export interface LogoConfig {
  effect:
    | "svg"
    | "typewriter"
    | "matrix"
    | "progressive"
    | "hexagonal"
    | "hex-matrix"
    | "hex-pulse"
    | "hex-build";
  speed: number;
  useGradient: boolean;
  showSubtitle: boolean;
  colorScheme?: "gradient" | "mono" | "neon";
  duration?: number;
}

// Default configuration for startup logo (using custom hexagonal design)
export const DEFAULT_LOGO_CONFIG: LogoConfig = {
  effect: "hexagonal",
  speed: 150,
  useGradient: true,
  showSubtitle: true,
  colorScheme: "gradient",
};

// Fast configuration for quick startups
export const FAST_LOGO_CONFIG: LogoConfig = {
  effect: "typewriter",
  speed: 50,
  useGradient: true,
  showSubtitle: false,
  colorScheme: "gradient",
};

// Minimal configuration for development
export const MINIMAL_LOGO_CONFIG: LogoConfig = {
  effect: "typewriter",
  speed: 30,
  useGradient: false,
  showSubtitle: false,
  colorScheme: "mono",
};

// Matrix effect for fun demonstrations
export const MATRIX_LOGO_CONFIG: LogoConfig = {
  effect: "matrix",
  speed: 100,
  useGradient: true,
  showSubtitle: true,
  duration: 2500,
};

// Progressive build effect
export const PROGRESSIVE_LOGO_CONFIG: LogoConfig = {
  effect: "progressive",
  speed: 80,
  useGradient: true,
  showSubtitle: true,
  colorScheme: "gradient",
};

// Hexagonal logo configurations
export const HEXAGONAL_LOGO_CONFIG: LogoConfig = {
  effect: "hexagonal",
  speed: 150,
  useGradient: true,
  showSubtitle: true,
  colorScheme: "gradient",
};

export const HEX_MATRIX_LOGO_CONFIG: LogoConfig = {
  effect: "hex-matrix",
  speed: 100,
  useGradient: true,
  showSubtitle: true,
  duration: 3000,
};

export const HEX_PULSE_LOGO_CONFIG: LogoConfig = {
  effect: "hex-pulse",
  speed: 200,
  useGradient: true,
  showSubtitle: true,
};

export const HEX_BUILD_LOGO_CONFIG: LogoConfig = {
  effect: "hex-build",
  speed: 120,
  useGradient: true,
  showSubtitle: true,
};

// Configuration for interactive menu (shorter animations)
export const MENU_LOGO_CONFIG: LogoConfig = {
  effect: "typewriter",
  speed: 60,
  useGradient: true,
  showSubtitle: false,
  colorScheme: "gradient",
};

// Environment-based configuration
export const getLogoConfig = (): LogoConfig => {
  const env = process.env["NODE_ENV"];
  const logoStyle = process.env["UIX_LOGO_STYLE"];

  // Check for custom logo style environment variable
  if (logoStyle) {
    switch (logoStyle.toLowerCase()) {
      case "fast":
        return FAST_LOGO_CONFIG;
      case "minimal":
        return MINIMAL_LOGO_CONFIG;
      case "matrix":
        return MATRIX_LOGO_CONFIG;
      case "progressive":
        return PROGRESSIVE_LOGO_CONFIG;
      case "hexagonal":
      case "hex":
        return HEXAGONAL_LOGO_CONFIG;
      case "hex-matrix":
        return HEX_MATRIX_LOGO_CONFIG;
      case "hex-pulse":
        return HEX_PULSE_LOGO_CONFIG;
      case "hex-build":
        return HEX_BUILD_LOGO_CONFIG;
      default:
        return DEFAULT_LOGO_CONFIG;
    }
  }

  // Environment-based defaults
  switch (env) {
    case "development":
      return FAST_LOGO_CONFIG;
    case "test":
      return MINIMAL_LOGO_CONFIG;
    case "production":
    default:
      return DEFAULT_LOGO_CONFIG;
  }
};

// Company branding colors (inspired by your SVG)
export const BRAND_COLORS = {
  primary: "#FFD600", // Yellow from SVG
  secondary: "#ADFF00", // Light green from SVG
  accent: "#00FFFF", // Cyan for highlights
  text: "#FFFFFF", // White for text
  dim: "#888888", // Gray for subtle text
} as const;

// ASCII art variations for different contexts
export const LOGO_VARIANTS = {
  // Full logo for startup
  full: "hexagonal",
  // Quick logo for menus
  quick: "typewriter",
  // Fun logo for demos
  demo: "hex-matrix",
  // Building effect for progress
  build: "hex-build",
  // Pulsing effect for attention
  pulse: "hex-pulse",
} as const;

// Export the current active configuration
export const ACTIVE_LOGO_CONFIG = getLogoConfig();
