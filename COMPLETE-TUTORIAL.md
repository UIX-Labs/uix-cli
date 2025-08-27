# Complete NPX CLI Tool Tutorial 📚

A comprehensive guide to creating, testing, and publishing your own NPX CLI tool from scratch.

## Table of Contents

1. [What is NPX and CLI Tools?](#what-is-npx-and-cli-tools)
2. [Understanding the Project](#understanding-the-project)
3. [Development Setup](#development-setup)
4. [Local Testing Guide](#local-testing-guide)
5. [Publishing to NPM](#publishing-to-npm)
6. [Code Structure Explained](#code-structure-explained)
7. [Customization Guide](#customization-guide)
8. [Best Practices](#best-practices)
9. [Troubleshooting](#troubleshooting)
10. [Advanced Topics](#advanced-topics)

## What is NPX and CLI Tools?

### NPX Overview
NPX is a package runner tool that comes with npm 5.2+. It allows users to execute packages without installing them globally:

```bash
# Instead of:
npm install -g your-cli-tool
your-cli-tool

# Users can do:
npx your-cli-tool
```

### Benefits of NPX
- **Always Latest**: Users get the latest version automatically
- **No Global Pollution**: Doesn't clutter global npm space
- **Easy Distribution**: Users don't need installation instructions
- **Version Control**: Can specify versions with `npx your-tool@1.2.3`

### CLI Tool Components
A CLI tool typically consists of:
- **Entry Point**: The main script that runs
- **Commands**: Different actions users can perform
- **Interactive UI**: Prompts and user input handling
- **Package Configuration**: `package.json` with `bin` field

## Understanding the Project

### What UIX CLI Does
Our CLI tool provides two main features:
1. **Boilerplate Cloning**: Clone pre-configured project templates
2. **Package Management**: Install popular npm packages interactively

### Architecture Overview
```
User Input → Commander.js → Command Router → Clack UI → Actions
```

### Key Technologies
- **TypeScript**: Type-safe development
- **Commander.js**: Command-line argument parsing
- **Clack**: Beautiful interactive prompts
- **Simple-git**: Git operations
- **Ora**: Loading spinners

## Development Setup

### Prerequisites Checklist
- [ ] Node.js 16+ installed
- [ ] NPM 7+ available
- [ ] Git configured
- [ ] Code editor ready
- [ ] Terminal/Command line access

### Step 1: Project Initialization

```bash
# Create project directory
mkdir uix-cli
cd uix-cli

# Initialize package.json
npm init -y

# Install dependencies
npm install @clack/prompts commander picocolors simple-git fs-extra ora

# Install dev dependencies
npm install --save-dev typescript @types/node @types/fs-extra tsx
```

### Step 2: Configure TypeScript

Create `tsconfig.json`:
```json
{
  "compilerOptions": {
    "target": "ES2020",
    "module": "commonjs",
    "outDir": "./dist",
    "rootDir": "./src",
    "strict": true,
    "esModuleInterop": true,
    "skipLibCheck": true
  },
  "include": ["src/**/*"],
  "exclude": ["node_modules", "dist"]
}
```

### Step 3: Setup Package.json

Key fields for CLI tools:

```json
{
  "name": "uix-cli",
  "version": "1.0.0",
  "bin": {
    "uix": "dist/index.js"
  },
  "scripts": {
    "build": "tsc",
    "dev": "tsx src/index.ts",
    "prepublishOnly": "npm run build"
  },
  "files": [
    "dist/**/*"
  ]
}
```

**Important Fields Explained:**
- `bin`: Maps command name to executable file
- `files`: What gets published to npm
- `prepublishOnly`: Ensures build before publishing

### Step 4: Create Source Structure

```bash
mkdir src
mkdir src/commands
touch src/index.ts
touch src/commands/boilerplate.ts
touch src/commands/package.ts
```

## Local Testing Guide

### Method 1: npm link (Recommended)

```bash
# Build the project
npm run build

# Create global symlink
npm link

# Test the CLI
uix --help
uix boilerplate

# When done testing
npm unlink -g uix-cli
```

### Method 2: Direct Node Execution

```bash
# Test TypeScript directly (development)
npm run dev

# Test built JavaScript
npm run build
node dist/index.js --help
```

### Method 3: NPX Local Testing

```bash
# From project root
npx . --help
npx . boilerplate
```

### Testing Checklist

- [ ] CLI starts without errors
- [ ] Help text displays correctly
- [ ] Interactive menu works
- [ ] Commands execute properly
- [ ] Error handling works
- [ ] Cancellation works (Ctrl+C)

### Common Testing Issues

**"Command not found" after npm link:**
```bash
# Fix: Unlink and relink
npm unlink -g uix-cli
npm link
```

**Permission errors on macOS/Linux:**
```bash
# Option 1: Use sudo
sudo npm link

# Option 2: Use npx instead
npx .
```

**TypeScript compilation errors:**
```bash
# Clean build
rm -rf dist/
npm run build
```

## Publishing to NPM

### First-Time Setup

1. **Create NPM Account**
   - Visit [npmjs.com](https://npmjs.com)
   - Sign up for free account
   - Verify email address

2. **Login via CLI**
   ```bash
   npm login
   # Enter username, password, email
   ```

3. **Verify Login**
   ```bash
   npm whoami
   ```

### Pre-Publishing Checklist

- [ ] Choose unique package name
- [ ] Set appropriate version (1.0.0 for first release)
- [ ] Build project successfully
- [ ] Test locally with npm link
- [ ] Update README.md
- [ ] Add LICENSE file

### Publishing Process

1. **Check Package Name Availability**
   ```bash
   npm info your-package-name
   # If returns 404, name is available
   ```

2. **Final Build and Test**
   ```bash
   npm run build
   npm link
   your-cli-name --help
   ```

3. **Publish to NPM**
   ```bash
   npm publish
   ```

4. **Verify Publication**
   ```bash
   npx your-package-name@latest --version
   ```

### Version Management

Use semantic versioning (semver):

```bash
# Bug fixes (1.0.0 → 1.0.1)
npm version patch

# New features (1.0.0 → 1.1.0)
npm version minor

# Breaking changes (1.0.0 → 2.0.0)
npm version major

# Then publish
npm publish
```

## Code Structure Explained

### Entry Point (`src/index.ts`)

```typescript
#!/usr/bin/env node
import { Command } from 'commander';

const program = new Command();

program
  .name('uix')
  .description('CLI tool description')
  .version('1.0.0');

program
  .command('boilerplate')
  .action(async () => {
    await boilerplateCommand();
  });

program.parse();
```

**Key Points:**
- `#!/usr/bin/env node`: Shebang for Unix systems
- Commander.js handles argument parsing
- Actions are async functions
- `program.parse()` processes command line arguments

### Command Structure

Each command follows this pattern:

```typescript
import * as clack from '@clack/prompts';
import colors from 'picocolors';

export async function yourCommand(): Promise<void> {
  clack.intro(colors.inverse(' Your Command '));

  try {
    // Get user input
    const choice = await clack.select({
      message: 'What would you like to do?',
      options: [...]
    });

    if (clack.isCancel(choice)) {
      clack.cancel('Operation cancelled.');
      return;
    }

    // Perform action
    await performAction(choice);

    clack.outro(colors.green('Success!'));
  } catch (error) {
    clack.log.error(colors.red(`Error: ${error.message}`));
  }
}
```

### UI Patterns with Clack

**Text Input:**
```typescript
const name = await clack.text({
  message: 'Enter project name:',
  placeholder: 'my-project',
  validate: (value) => {
    if (!value) return 'Name is required!';
    if (!/^[a-zA-Z0-9-]+$/.test(value)) return 'Invalid format!';
  }
});
```

**Selection:**
```typescript
const choice = await clack.select({
  message: 'Select option:',
  options: [
    { value: 'option1', label: 'Option 1', hint: 'Description' },
    { value: 'option2', label: 'Option 2', hint: 'Description' }
  ]
});
```

**Multi-select:**
```typescript
const packages = await clack.multiselect({
  message: 'Select packages:',
  options: packages.map(pkg => ({
    value: pkg.name,
    label: pkg.name,
    hint: pkg.description
  }))
});
```

## Customization Guide

### Adding New Commands

1. **Create Command File**
   ```typescript
   // src/commands/deploy.ts
   export async function deployCommand(): Promise<void> {
     // Command logic here
   }
   ```

2. **Register in Main File**
   ```typescript
   // src/index.ts
   import { deployCommand } from './commands/deploy';

   program
     .command('deploy')
     .description('Deploy your project')
     .action(deployCommand);
   ```

### Adding Boilerplates

Edit `src/commands/boilerplate.ts`:

```typescript
const BOILERPLATES = [
  // Add new boilerplate
  {
    name: 'Your Template',
    description: 'Template description',
    repository: 'https://github.com/org/template.git',
    category: 'Category'
  }
];
```

### Adding Popular Packages

Edit `src/commands/package.ts`:

```typescript
const POPULAR_PACKAGES = [
  // Add new package
  {
    name: 'package-name',
    description: 'What it does',
    category: 'Category',
    installType: 'dependency'
  }
];
```

## Best Practices

### Error Handling

```typescript
try {
  await riskyOperation();
} catch (error) {
  clack.log.error(colors.red(`Error: ${error.message}`));
  process.exit(1);
}
```

### User Input Validation

```typescript
const input = await clack.text({
  message: 'Enter value:',
  validate: (value) => {
    if (!value) return 'Required!';
    if (value.length < 3) return 'Too short!';
    if (!/^[a-z]+$/.test(value)) return 'Invalid format!';
  }
});
```

### Progress Indication

```typescript
import ora from 'ora';

const spinner = ora('Processing...').start();
try {
  await longRunningTask();
  spinner.succeed('Completed!');
} catch (error) {
  spinner.fail('Failed!');
  throw error;
}
```

### Graceful Cancellation

```typescript
process.on('SIGINT', () => {
  clack.cancel('Operation cancelled.');
  process.exit(0);
});
```

## Troubleshooting

### Development Issues

**TypeScript errors:**
```bash
# Check for errors without building
npx tsc --noEmit

# Clear and rebuild
rm -rf dist/ && npm run build
```

**Import/export issues:**
```typescript
// Use proper imports
import * as clack from '@clack/prompts';
import colors from 'picocolors';

// Avoid default imports for CommonJS modules
```

**Path resolution:**
```typescript
// Use path.resolve for file operations
import * as path from 'path';
const fullPath = path.resolve(folderName);
```

### Runtime Issues

**Command not found:**
```bash
# Check bin field in package.json
# Ensure file has correct shebang: #!/usr/bin/env node
# Check file permissions: chmod +x dist/index.js
```

**Module resolution errors:**
```bash
# Check dependencies are installed
npm install

# Ensure proper exports in command files
export async function commandName(): Promise<void>
```

### Publishing Issues

**Name conflicts:**
```bash
# Check name availability
npm info your-package-name

# Try scoped package: @your-org/package-name
```

**Authentication errors:**
```bash
# Re-login to npm
npm logout && npm login
```

## Advanced Topics

### Environment Detection

```typescript
const isDevelopment = process.env.NODE_ENV === 'development';
const isCI = process.env.CI === 'true';
```

### Configuration Files

```typescript
import * as path from 'path';
import * as fs from 'fs-extra';

const configPath = path.join(os.homedir(), '.uix-cli.json');
const config = await fs.readJson(configPath).catch(() => ({}));
```

### Updating Mechanism

```typescript
import { exec } from 'child_process';

async function checkForUpdates() {
  const { stdout } = await exec('npm view uix-cli version');
  const latestVersion = stdout.trim();
  // Compare with current version
}
```

### Plugin System

```typescript
// Dynamic command loading
const commandFiles = await fs.readdir('./commands');
for (const file of commandFiles) {
  const command = await import(`./commands/${file}`);
  program.command(command.name).action(command.handler);
}
```

## Next Steps

1. **Customize the CLI** for your organization's needs
2. **Add your real repositories** to the boilerplate list
3. **Test thoroughly** with your team
4. **Publish to npm** with your organization's name
5. **Create documentation** for your team
6. **Set up CI/CD** for automated publishing
7. **Gather feedback** and iterate

## Resources

- [Commander.js Documentation](https://github.com/tj/commander.js)
- [Clack Prompts](https://github.com/natemoo-re/clack)
- [NPM Publishing Guide](https://docs.npmjs.com/cli/v8/commands/npm-publish)
- [Semantic Versioning](https://semver.org/)
- [TypeScript Handbook](https://www.typescriptlang.org/docs/)

## Support

If you encounter issues:
1. Check this tutorial first
2. Look at the existing code examples
3. Test with `npm run dev` for development
4. Use `npm link` for local testing
5. Check npm logs for publishing issues

Happy coding! 🚀
