# Development Guide 🛠️

This guide will help you get started with developing UIX CLI, whether you're fixing bugs, adding features, or just exploring the codebase.

## 📋 Table of Contents

- [Prerequisites](#prerequisites)
- [Project Structure](#project-structure)
- [Getting Started](#getting-started)
- [Development Workflow](#development-workflow)
- [Adding Features](#adding-features)
- [Testing](#testing)
- [Code Style](#code-style)
- [Debugging](#debugging)
- [Release Process](#release-process)
- [Contributing Guidelines](#contributing-guidelines)

## Prerequisites

Before you begin, ensure you have the following installed:

- **Node.js** (v16 or higher)
- **npm** (v7 or higher)
- **Git**
- **TypeScript** knowledge
- A code editor (VS Code recommended)

## Project Structure

```
uix-cli/
├── src/                    # Source code
│   ├── commands/          # Command implementations
│   │   ├── boilerplate.ts # Boilerplate cloning logic
│   │   └── package.ts     # Package management logic
│   └── index.ts           # Main entry point
├── dist/                  # Compiled JavaScript (generated)
├── package.json           # Project configuration
├── tsconfig.json          # TypeScript configuration
├── README.md              # User documentation
├── DEVELOPMENT.md         # This file
└── LICENSE                # MIT License
```

### Key Files

- **`src/index.ts`**: Main CLI entry point, handles argument parsing and routing
- **`src/commands/boilerplate.ts`**: All boilerplate-related functionality
- **`src/commands/package.ts`**: Package management and installation logic
- **`package.json`**: Dependencies, scripts, and CLI binary configuration

## Getting Started

### 1. Clone and Setup

```bash
# Clone the repository
git clone https://github.com/your-org/uix-cli.git
cd uix-cli

# Install dependencies
npm install

# Build the project
npm run build
```

### 2. Link for Local Testing

```bash
# Create a global symlink for testing
npm link

# Test the CLI
uix --help
uix boilerplate
```

### 3. Development Mode

```bash
# Run in development mode (auto-reload)
npm run dev

# This runs: tsx src/index.ts
```

## Development Workflow

### Daily Development

1. **Pull latest changes**
   ```bash
   git pull origin main
   npm install  # In case dependencies changed
   ```

2. **Create a feature branch**
   ```bash
   git checkout -b feature/your-feature-name
   ```

3. **Make your changes**
   - Edit TypeScript files in `src/`
   - Test with `npm run dev`

4. **Build and test**
   ```bash
   npm run build
   uix --help  # Test the built version
   ```

5. **Commit and push**
   ```bash
   git add .
   git commit -m "feat: add your feature description"
   git push origin feature/your-feature-name
   ```

### Available Scripts

| Script | Command | Description |
|--------|---------|-------------|
| `dev` | `tsx src/index.ts` | Development mode with hot reload |
| `build` | `tsc` | Compile TypeScript to JavaScript |
| `start` | `node dist/index.js` | Run the compiled CLI |
| `prepublishOnly` | `npm run build` | Pre-publish hook |

## Adding Features

### Adding a New Command

1. **Create the command file**
   ```bash
   touch src/commands/your-command.ts
   ```

2. **Implement the command**
   ```typescript
   // src/commands/your-command.ts
   import * as clack from '@clack/prompts';
   import colors from 'picocolors';

   export async function yourCommand(): Promise<void> {
     clack.intro(colors.inverse(' Your Command '));

     // Your command logic here

     clack.outro(colors.green('Command completed!'));
   }
   ```

3. **Register in main file**
   ```typescript
   // src/index.ts
   import { yourCommand } from './commands/your-command';

   // Add to program
   program
     .command('your-command')
     .description('Description of your command')
     .action(async () => {
       await yourCommand();
     });

   // Add to interactive menu
   const choice = await clack.select({
     message: 'What would you like to do?',
     options: [
       // ... existing options
       {
         value: 'your-command',
         label: '🎯 Your Command',
         hint: 'Description of your command'
       }
     ],
   });
   ```

### Adding a New Boilerplate

Edit `src/commands/boilerplate.ts` and add to the `BOILERPLATES` array:

```typescript
{
  name: 'Your Template Name',
  description: 'Brief description of what this template includes',
  repository: 'https://github.com/your-org/template-repo.git',
  branch: 'main', // optional, defaults to main
  category: 'Your Category' // Frontend, Backend, Full Stack, etc.
}
```

### Adding Popular Packages

Edit `src/commands/package.ts` and add to the `POPULAR_PACKAGES` array:

```typescript
{
  name: 'package-name',
  description: 'What this package does',
  category: 'Package Category', // UI/CSS, State Management, etc.
  installType: 'dependency', // or 'devDependency'
  postInstallMessage: 'Optional setup instructions' // optional
}
```

## Testing

### Manual Testing

1. **Test interactive mode**
   ```bash
   npm run dev
   # Should show the main menu
   ```

2. **Test specific commands**
   ```bash
   npm run dev boilerplate
   npm run dev package
   ```

3. **Test built version**
   ```bash
   npm run build
   uix boilerplate
   uix package
   ```

### Testing Checklist

Before submitting a PR, ensure:

- [ ] CLI starts without errors
- [ ] Interactive menu works
- [ ] All commands execute successfully
- [ ] Error handling works (try canceling operations)
- [ ] Help text displays correctly (`uix --help`)
- [ ] TypeScript compiles without errors
- [ ] New features are documented

### Testing Edge Cases

- **No package.json**: Test package commands in empty directories
- **Git not available**: Test boilerplate cloning without git
- **Network issues**: Test behavior with no internet connection
- **Invalid input**: Test with malformed package names, invalid folder names
- **Cancellation**: Test Ctrl+C and ESC key handling

## Code Style

### TypeScript Guidelines

- Use **strict mode** (enabled in tsconfig.json)
- Prefer **interfaces** over types for object shapes
- Use **async/await** over promises
- Add **type annotations** for function parameters and returns
- Use **const assertions** where appropriate

### Clack UI Patterns

```typescript
// Good: Consistent error handling
if (clack.isCancel(choice)) {
  clack.cancel('Operation cancelled.');
  return;
}

// Good: Descriptive messages
const result = await clack.text({
  message: 'Clear, actionable message',
  placeholder: 'helpful placeholder',
  validate: (value) => {
    if (!value) return 'This field is required!';
    // Add more validation as needed
    return;
  }
});

// Good: Colored output
clack.log.success(colors.green('Success message'));
clack.log.error(colors.red('Error message'));
clack.log.warn(colors.yellow('Warning message'));
```

### File Organization

- **Keep commands separate**: Each major feature should be its own file
- **Export interfaces**: Make types reusable across files
- **Use descriptive names**: Functions and variables should be self-documenting
- **Add JSDoc comments**: For complex functions and interfaces

## Debugging

### Console Debugging

```typescript
// Temporary debugging (remove before commit)
console.log('DEBUG:', { variable, anotherVariable });

// Better: Use clack logging
clack.log.info(colors.dim(`Debug: ${JSON.stringify(data)}`));
```

### Common Issues

1. **"Command not found"** after npm link
   ```bash
   npm unlink -g uix-cli
   npm link
   ```

2. **TypeScript errors** in development
   ```bash
   # Check for syntax errors
   npx tsc --noEmit
   ```

3. **Package.json not found** errors
   ```bash
   # Test in different directories
   cd /tmp
   mkdir test-project
   cd test-project
   uix package  # Should prompt to initialize
   ```

## Release Process

### Version Management

We follow [Semantic Versioning](https://semver.org/):

- **Patch** (1.0.0 → 1.0.1): Bug fixes, small improvements
- **Minor** (1.0.0 → 1.1.0): New features, backward compatible
- **Major** (1.0.0 → 2.0.0): Breaking changes

### Release Steps

1. **Ensure everything is committed**
   ```bash
   git status  # Should be clean
   ```

2. **Build and test thoroughly**
   ```bash
   npm run build
   # Test manually with various scenarios
   ```

3. **Update version**
   ```bash
   npm version patch  # or minor/major
   ```

4. **Push to GitHub**
   ```bash
   git push origin main --tags
   ```

5. **Publish to npm**
   ```bash
   npm publish
   ```

6. **Verify publication**
   ```bash
   npx uix-cli@latest --version
   ```

## Contributing Guidelines

### Before Starting

1. **Check existing issues** and PRs to avoid duplicate work
2. **Create an issue** for new features to discuss the approach
3. **Fork the repository** and create a feature branch

### Pull Request Process

1. **Write clear commit messages**
   ```
   feat: add new boilerplate for Svelte projects
   fix: handle network errors in package installation
   docs: update README with new command examples
   ```

2. **Test your changes thoroughly**
3. **Update documentation** if needed
4. **Keep PRs focused** - one feature or fix per PR

### Code Review Checklist

- [ ] Code follows project conventions
- [ ] All new features are tested
- [ ] Documentation is updated
- [ ] No breaking changes (unless major version)
- [ ] Error handling is comprehensive
- [ ] User experience is intuitive

## Getting Help

- **GitHub Issues**: Report bugs or request features
- **GitHub Discussions**: Ask questions or discuss ideas
- **Code Comments**: Check inline documentation
- **README.md**: User-facing documentation

## Useful Resources

- [Clack Documentation](https://github.com/natemoo-re/clack)
- [Commander.js Documentation](https://github.com/tj/commander.js)
- [TypeScript Handbook](https://www.typescriptlang.org/docs/)
- [npm CLI Documentation](https://docs.npmjs.com/cli/)

---

Happy coding! 🚀
