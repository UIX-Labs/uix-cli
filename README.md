# UIX CLI 🚀

A powerful command-line tool for cloning organization boilerplates and managing npm packages with a beautiful interactive interface.

![CLI Demo](https://via.placeholder.com/800x400/1a1a2e/16213e?text=UIX+CLI+Demo)

## ✨ Features

- 📦 **Clone Boilerplates**: Instantly clone pre-configured project templates
- 🔍 **Package Management**: Browse, search, and install popular npm packages
- 🎨 **Beautiful UI**: Clean, interactive command-line interface powered by Clack
- 🏗️ **Smart Setup**: Automatic project initialization and configuration
- 📋 **Bulk Operations**: Install multiple packages at once
- 🔧 **Developer Friendly**: TypeScript support with comprehensive error handling

## 🚀 Quick Start

### Using NPX (Recommended)

```bash
npx uix-cli
```

### Global Installation

```bash
npm install -g uix-cli
uix
```

## 📖 Usage

### Interactive Mode

Simply run the CLI without arguments to enter interactive mode:

```bash
npx uix-cli
```

### Direct Commands

#### Clone a Boilerplate

```bash
npx uix-cli boilerplate
# or
npx uix-cli bp
```

#### Manage Packages

```bash
npx uix-cli package
# or
npx uix-cli pkg
```

## 🏗️ Available Boilerplates

Our CLI comes with pre-configured boilerplates for various project types:

| Template | Description | Category |
|----------|-------------|----------|
| **React TypeScript Starter** | Modern React app with TypeScript, Vite, and Tailwind CSS | Frontend |
| **Node.js Express API** | RESTful API with Express, TypeScript, and MongoDB | Backend |
| **Next.js Full Stack** | Full-stack Next.js app with authentication and database | Full Stack |
| **React Native Mobile** | Cross-platform mobile app with Expo and TypeScript | Mobile |
| **Vue 3 SPA** | Single Page Application with Vue 3, Composition API, and Pinia | Frontend |
| **Microservice Template** | Microservice template with Docker, Kubernetes configs | Backend |

## 📦 Package Categories

Browse packages by category:

- 🎨 **UI/CSS**: Tailwind CSS, Material-UI, Styled Components, Chakra UI
- ⚡ **Frontend Frameworks**: React, Vue, Svelte
- 🗄️ **State Management**: Zustand, Redux, MobX
- 🚀 **Backend**: Express, Fastify, Prisma
- 🔧 **Development Tools**: TypeScript, ESLint, Prettier
- ✅ **Testing**: Jest, Vitest, Cypress
- 🛠️ **Utilities**: Lodash, Day.js, UUID

## 🛠️ Development

### Prerequisites

- Node.js 16+
- npm or yarn
- Git

### Setup

1. **Clone the repository**
   ```bash
   git clone https://github.com/your-org/uix-cli.git
   cd uix-cli
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Build the project**
   ```bash
   npm run build
   ```

4. **Link for local testing**
   ```bash
   npm link
   ```

   Now you can test locally:
   ```bash
   uix --help
   ```

5. **Development mode**
   ```bash
   npm run dev
   ```

### Testing Locally

After linking the package:

```bash
# Test the main command
uix

# Test boilerplate command
uix boilerplate

# Test package command
uix package
```

### Unlink when done

```bash
npm unlink -g uix-cli
```

## 📦 Publishing

### First-time Setup

1. **Create npm account** (if you don't have one)
   ```bash
   npm adduser
   ```

2. **Login to npm**
   ```bash
   npm login
   ```

### Publishing Process

1. **Update version**
   ```bash
   npm version patch # or minor/major
   ```

2. **Build the project**
   ```bash
   npm run build
   ```

3. **Publish to npm**
   ```bash
   npm publish
   ```

### Version Management

- `npm version patch` - Bug fixes (1.0.0 → 1.0.1)
- `npm version minor` - New features (1.0.0 → 1.1.0)
- `npm version major` - Breaking changes (1.0.0 → 2.0.0)

## ⚙️ Configuration

### Adding Custom Boilerplates

Edit `src/commands/boilerplate.ts` and add to the `BOILERPLATES` array:

```typescript
{
  name: 'Your Template',
  description: 'Description of your template',
  repository: 'https://github.com/your-org/your-template.git',
  branch: 'main',
  category: 'Your Category'
}
```

### Adding Popular Packages

Edit `src/commands/package.ts` and add to the `POPULAR_PACKAGES` array:

```typescript
{
  name: 'package-name',
  description: 'Package description',
  category: 'Category',
  installType: 'dependency' | 'devDependency',
  postInstallMessage: 'Optional setup message'
}
```

## 🔧 API Reference

### Commands

| Command | Alias | Description |
|---------|-------|-------------|
| `boilerplate` | `bp` | Clone organization boilerplate repositories |
| `package` | `pkg` | Install and manage npm packages |

### Options

| Option | Description |
|--------|-------------|
| `-V, --version` | Output version number |
| `-h, --help` | Display help information |

## 🤝 Contributing

We welcome contributions! Please see our [Contributing Guidelines](CONTRIBUTING.md) for details.

### Development Workflow

1. Fork the repository
2. Create a feature branch: `git checkout -b feature/amazing-feature`
3. Make your changes
4. Build and test: `npm run build && npm run test`
5. Commit: `git commit -m 'Add amazing feature'`
6. Push: `git push origin feature/amazing-feature`
7. Open a Pull Request

## 📝 Scripts

| Script | Description |
|--------|-------------|
| `npm run build` | Build TypeScript to JavaScript |
| `npm run dev` | Run in development mode with tsx |
| `npm start` | Run the built CLI |
| `npm run prepublishOnly` | Pre-publish hook (runs build) |

## 🐛 Troubleshooting

### Common Issues

**Command not found after npm link**
```bash
# Unlink and relink
npm unlink -g uix-cli
npm link
```

**Permission errors on macOS/Linux**
```bash
sudo npm link
# or use npx instead
npx uix-cli
```

**TypeScript compilation errors**
```bash
# Clean and rebuild
rm -rf dist/
npm run build
```

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🙏 Acknowledgments

- [Clack](https://github.com/natemoo-re/clack) - Beautiful CLI prompts
- [Commander.js](https://github.com/tj/commander.js) - Command-line interface
- [Simple Git](https://github.com/steveukx/git-js) - Git operations in Node.js

## 📞 Support

- 📧 Email: support@your-org.com
- 🐛 Issues: [GitHub Issues](https://github.com/your-org/uix-cli/issues)
- 💬 Discussions: [GitHub Discussions](https://github.com/your-org/uix-cli/discussions)

---

<div align="center">
  Made with ❤️ by Your Organization
</div>
