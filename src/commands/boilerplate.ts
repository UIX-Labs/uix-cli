import * as clack from "@clack/prompts";
import colors from "picocolors";
import simpleGit from "simple-git";
import * as fs from "fs-extra";
import * as path from "path";
import ora from "ora";

// Define your organization's boilerplate repositories
interface Boilerplate {
  name: string;
  description: string;
  repository: string;
  branch?: string;
  category?: string;
}

const BOILERPLATES: Boilerplate[] = [
  {
    name: "React TypeScript Starter",
    description: "Modern React app with TypeScript, Vite, and Tailwind CSS",
    repository: "https://github.com/UIX-Labs/modern-react-kit",
    branch: "main",
    category: "Frontend",
  },
  {
    name: "Node.js Express API",
    description: "RESTful API with Express, TypeScript, and MongoDB",
    repository: "https://github.com/your-org/node-express-api.git",
    branch: "main",
    category: "Backend",
  },
  {
    name: "Next.js Full Stack",
    description: "Full-stack Next.js app with authentication and database",
    repository: "https://github.com/your-org/nextjs-fullstack.git",
    branch: "main",
    category: "Full Stack",
  },
  {
    name: "React Native Mobile",
    description: "Cross-platform mobile app with Expo and TypeScript",
    repository: "https://github.com/your-org/react-native-starter.git",
    branch: "main",
    category: "Mobile",
  },
  {
    name: "Vue 3 SPA",
    description:
      "Single Page Application with Vue 3, Composition API, and Pinia",
    repository: "https://github.com/your-org/vue3-spa.git",
    branch: "main",
    category: "Frontend",
  },
  {
    name: "Microservice Template",
    description: "Microservice template with Docker, Kubernetes configs",
    repository: "https://github.com/your-org/microservice-template.git",
    branch: "main",
    category: "Backend",
  },
];

export async function boilerplateCommand(): Promise<void> {
  clack.intro(colors.inverse(" Boilerplate Generator "));

  try {
    // Show available boilerplates
    const boilerplateChoice = await clack.select({
      message: "Select a boilerplate to clone:",
      options: BOILERPLATES.map((bp, index) => ({
        value: index.toString(),
        label: `${getCategoryEmoji(bp.category)} ${bp.name}`,
        hint: bp.description,
      })),
    });

    if (clack.isCancel(boilerplateChoice)) {
      clack.cancel("Operation cancelled.");
      return;
    }

    const selectedBoilerplate =
      BOILERPLATES[parseInt(boilerplateChoice as string)];

    if (!selectedBoilerplate) {
      clack.cancel("Invalid boilerplate selection.");
      return;
    }

    // Ask for folder name
    const folderName = await clack.text({
      message: "Enter the folder name for your project:",
      placeholder: "my-awesome-project",
      validate: (value) => {
        if (!value) return "Folder name is required!";
        if (!/^[a-zA-Z0-9-_]+$/.test(value)) {
          return "Folder name can only contain letters, numbers, hyphens, and underscores!";
        }
        if (fs.existsSync(value)) {
          return "A folder with this name already exists!";
        }
        return;
      },
    });

    if (clack.isCancel(folderName)) {
      clack.cancel("Operation cancelled.");
      return;
    }

    // Confirm before cloning
    const shouldContinue = await clack.confirm({
      message: `Clone "${selectedBoilerplate.name}" into "${folderName}"?`,
    });

    if (clack.isCancel(shouldContinue) || !shouldContinue) {
      clack.cancel("Operation cancelled.");
      return;
    }

    // Clone the repository
    await cloneRepository(selectedBoilerplate, folderName as string);

    // Post-clone setup
    await postCloneSetup(folderName as string, selectedBoilerplate);

    clack.outro(
      colors.green(
        `🎉 Successfully created "${folderName}" from "${selectedBoilerplate.name}"!`,
      ),
    );

    // Show next steps
    showNextSteps(folderName as string);
  } catch (error) {
    clack.log.error(
      colors.red(
        `Error: ${error instanceof Error ? error.message : "Unknown error"}`,
      ),
    );
    clack.outro(colors.red("Failed to create boilerplate."));
  }
}

async function cloneRepository(
  boilerplate: Boilerplate,
  folderName: string,
): Promise<void> {
  const spinner = ora({
    text: `Cloning ${boilerplate.name}...`,
    color: "cyan",
  }).start();

  try {
    const git = simpleGit();

    // Clone with specific branch if specified
    const cloneOptions: string[] = ["--depth", "1"];
    if (boilerplate.branch) {
      cloneOptions.push("--branch", boilerplate.branch);
    }

    await git.clone(boilerplate.repository, folderName, cloneOptions);

    spinner.succeed(colors.green(`Successfully cloned ${boilerplate.name}`));
  } catch (error) {
    spinner.fail(colors.red(`Failed to clone repository`));
    throw new Error(
      `Clone failed: ${error instanceof Error ? error.message : "Unknown error"}`,
    );
  }
}

async function postCloneSetup(
  folderName: string,
  boilerplate: Boilerplate,
): Promise<void> {
  const spinner = ora({
    text: "Setting up project...",
    color: "yellow",
  }).start();

  try {
    const projectPath = path.resolve(folderName);

    // Remove .git directory to start fresh
    const gitDir = path.join(projectPath, ".git");
    if (await fs.pathExists(gitDir)) {
      await fs.remove(gitDir);
    }

    // Update package.json if it exists
    const packageJsonPath = path.join(projectPath, "package.json");
    if (await fs.pathExists(packageJsonPath)) {
      const packageJson = await fs.readJson(packageJsonPath);

      // Update name to match folder name
      packageJson.name = folderName;
      packageJson.version = "0.1.0";

      // Remove any organization-specific fields
      delete packageJson.repository;
      delete packageJson.bugs;
      delete packageJson.homepage;

      await fs.writeJson(packageJsonPath, packageJson, { spaces: 2 });
    }

    // Create a basic README if it doesn't exist
    const readmePath = path.join(projectPath, "README.md");
    if (!(await fs.pathExists(readmePath))) {
      const readmeContent = `# ${folderName}

This project was created using UIX CLI with the "${boilerplate.name}" boilerplate.

## Getting Started

1. Install dependencies:
   \`\`\`bash
   npm install
   \`\`\`

2. Start development server:
   \`\`\`bash
   npm run dev
   \`\`\`

## About This Boilerplate

${boilerplate.description}

---

Generated with ❤️ using [UIX CLI](https://github.com/your-org/uix-cli)
`;
      await fs.writeFile(readmePath, readmeContent);
    }

    spinner.succeed(colors.green("Project setup completed"));
  } catch (error) {
    spinner.warn(colors.yellow("Project cloned but setup had issues"));
    console.warn(
      colors.dim(
        `Setup warning: ${error instanceof Error ? error.message : "Unknown error"}`,
      ),
    );
  }
}

function getCategoryEmoji(category?: string): string {
  switch (category) {
    case "Frontend":
      return "🎨";
    case "Backend":
      return "⚡";
    case "Full Stack":
      return "🔄";
    case "Mobile":
      return "📱";
    case "Desktop":
      return "🖥️";
    default:
      return "📦";
  }
}

function showNextSteps(folderName: string): void {
  console.log("\n" + colors.bold("📋 Next Steps:"));
  console.log(colors.dim("├─") + ` cd ${folderName}`);
  console.log(colors.dim("├─") + " npm install");
  console.log(colors.dim("├─") + " npm run dev");
  console.log(colors.dim("└─") + " Start building something amazing! ✨\n");
}

// Export for testing
export { BOILERPLATES };
