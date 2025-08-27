import * as clack from '@clack/prompts';
import colors from 'picocolors';
import * as fs from 'fs-extra';
import * as path from 'path';
import { exec } from 'child_process';
import { promisify } from 'util';
import ora from 'ora';

const execAsync = promisify(exec);

interface Package {
  name: string;
  description: string;
  category: string;
  installType: 'dependency' | 'devDependency';
  postInstallMessage?: string;
}

// Popular packages categorized for easy selection
const POPULAR_PACKAGES: Package[] = [
  // Frontend Framework Libraries
  {
    name: 'react',
    description: 'A JavaScript library for building user interfaces',
    category: 'Frontend Framework',
    installType: 'dependency'
  },
  {
    name: 'vue',
    description: 'The Progressive JavaScript Framework',
    category: 'Frontend Framework',
    installType: 'dependency'
  },
  {
    name: 'svelte',
    description: 'Cybernetically enhanced web apps',
    category: 'Frontend Framework',
    installType: 'dependency'
  },

  // UI Libraries
  {
    name: 'tailwindcss',
    description: 'A utility-first CSS framework',
    category: 'UI/CSS',
    installType: 'devDependency',
    postInstallMessage: 'Don\'t forget to configure Tailwind CSS with your build process!'
  },
  {
    name: '@mui/material',
    description: 'React components implementing Google\'s Material Design',
    category: 'UI/CSS',
    installType: 'dependency'
  },
  {
    name: 'styled-components',
    description: 'CSS-in-JS library for styling React components',
    category: 'UI/CSS',
    installType: 'dependency'
  },
  {
    name: 'chakra-ui',
    description: 'Simple, Modular and Accessible UI Components for React',
    category: 'UI/CSS',
    installType: 'dependency'
  },

  // State Management
  {
    name: 'zustand',
    description: 'A small, fast and scalable bearbones state-management solution',
    category: 'State Management',
    installType: 'dependency'
  },
  {
    name: 'redux',
    description: 'Predictable state container for JavaScript apps',
    category: 'State Management',
    installType: 'dependency'
  },
  {
    name: 'mobx',
    description: 'Simple, scalable state management through reactive programming',
    category: 'State Management',
    installType: 'dependency'
  },

  // Backend/API
  {
    name: 'express',
    description: 'Fast, unopinionated, minimalist web framework for Node.js',
    category: 'Backend',
    installType: 'dependency'
  },
  {
    name: 'fastify',
    description: 'Fast and low overhead web framework for Node.js',
    category: 'Backend',
    installType: 'dependency'
  },
  {
    name: 'axios',
    description: 'Promise based HTTP client for the browser and Node.js',
    category: 'HTTP Client',
    installType: 'dependency'
  },
  {
    name: 'prisma',
    description: 'Next-generation Node.js and TypeScript ORM',
    category: 'Database',
    installType: 'dependency'
  },

  // Development Tools
  {
    name: 'typescript',
    description: 'TypeScript is a superset of JavaScript that compiles to clean JavaScript',
    category: 'Development',
    installType: 'devDependency'
  },
  {
    name: 'vite',
    description: 'Next generation frontend tooling',
    category: 'Build Tools',
    installType: 'devDependency'
  },
  {
    name: 'webpack',
    description: 'A bundler for javascript and friends',
    category: 'Build Tools',
    installType: 'devDependency'
  },
  {
    name: 'eslint',
    description: 'An AST-based pattern checker for JavaScript',
    category: 'Development',
    installType: 'devDependency'
  },
  {
    name: 'prettier',
    description: 'An opinionated code formatter',
    category: 'Development',
    installType: 'devDependency'
  },

  // Testing
  {
    name: 'jest',
    description: 'Delightful JavaScript Testing Framework',
    category: 'Testing',
    installType: 'devDependency'
  },
  {
    name: 'vitest',
    description: 'A blazing fast unit test framework powered by Vite',
    category: 'Testing',
    installType: 'devDependency'
  },
  {
    name: 'cypress',
    description: 'Fast, easy and reliable testing for anything that runs in a browser',
    category: 'Testing',
    installType: 'devDependency'
  },

  // Utilities
  {
    name: 'lodash',
    description: 'A modern JavaScript utility library',
    category: 'Utilities',
    installType: 'dependency'
  },
  {
    name: 'dayjs',
    description: 'Fast 2kB alternative to Moment.js with the same modern API',
    category: 'Utilities',
    installType: 'dependency'
  },
  {
    name: 'uuid',
    description: 'For the creation of RFC4122 UUIDs',
    category: 'Utilities',
    installType: 'dependency'
  }
];

export async function packageCommand(): Promise<void> {
  clack.intro(colors.inverse(' Package Manager '));

  try {
    // Check if we're in a Node.js project
    const packageJsonPath = path.resolve('package.json');
    const hasPackageJson = await fs.pathExists(packageJsonPath);

    if (!hasPackageJson) {
      const shouldInit = await clack.confirm({
        message: 'No package.json found. Would you like to initialize a new project?',
      });

      if (clack.isCancel(shouldInit)) {
        clack.cancel('Operation cancelled.');
        return;
      }

      if (shouldInit) {
        await initializeProject();
      } else {
        clack.outro(colors.red('Cannot install packages without a package.json file.'));
        return;
      }
    }

    const action = await clack.select({
      message: 'What would you like to do?',
      options: [
        {
          value: 'browse',
          label: '📦 Browse Popular Packages',
          hint: 'Choose from curated popular packages'
        },
        {
          value: 'search',
          label: '🔍 Search & Install Package',
          hint: 'Search for and install a specific package'
        },
        {
          value: 'bulk',
          label: '📋 Bulk Install',
          hint: 'Install multiple packages at once'
        },
        {
          value: 'info',
          label: 'ℹ️ Project Info',
          hint: 'Show current project dependencies'
        }
      ],
    });

    if (clack.isCancel(action)) {
      clack.cancel('Operation cancelled.');
      return;
    }

    switch (action) {
      case 'browse':
        await browsePackages();
        break;
      case 'search':
        await searchAndInstall();
        break;
      case 'bulk':
        await bulkInstall();
        break;
      case 'info':
        await showProjectInfo();
        break;
    }

  } catch (error) {
    clack.log.error(colors.red(`Error: ${error instanceof Error ? error.message : 'Unknown error'}`));
    clack.outro(colors.red('Package operation failed.'));
  }
}

async function initializeProject(): Promise<void> {
  const spinner = ora('Initializing project...').start();

  try {
    await execAsync('npm init -y');
    spinner.succeed(colors.green('Project initialized successfully!'));
  } catch (error) {
    spinner.fail('Failed to initialize project');
    throw error;
  }
}

async function browsePackages(): Promise<void> {
  const categories = [...new Set(POPULAR_PACKAGES.map(pkg => pkg.category))];

  const selectedCategory = await clack.select({
    message: 'Select a category:',
    options: categories.map(category => ({
      value: category,
      label: `${getCategoryEmoji(category)} ${category}`,
      hint: `${POPULAR_PACKAGES.filter(pkg => pkg.category === category).length} packages`
    })),
  });

  if (clack.isCancel(selectedCategory)) {
    clack.cancel('Operation cancelled.');
    return;
  }

  const categoryPackages = POPULAR_PACKAGES.filter(pkg => pkg.category === selectedCategory);

  const selectedPackages = await clack.multiselect({
    message: `Select packages from ${selectedCategory}:`,
    options: categoryPackages.map(pkg => ({
      value: pkg.name,
      label: pkg.name,
      hint: pkg.description
    })),
    required: false,
  });

  if (clack.isCancel(selectedPackages) || selectedPackages.length === 0) {
    clack.cancel('No packages selected.');
    return;
  }

  await installPackages(selectedPackages.map(name =>
    POPULAR_PACKAGES.find(pkg => pkg.name === name)!
  ));
}

async function searchAndInstall(): Promise<void> {
  const packageName = await clack.text({
    message: 'Enter the package name to install:',
    placeholder: 'express, react, lodash...',
    validate: (value) => {
      if (!value) return 'Package name is required!';
      if (!/^[@a-zA-Z0-9\-_\/\.]+$/.test(value)) {
        return 'Invalid package name format!';
      }
      return;
    },
  });

  if (clack.isCancel(packageName)) {
    clack.cancel('Operation cancelled.');
    return;
  }

  const installType = await clack.select({
    message: 'Install as:',
    options: [
      { value: 'dependency', label: '📦 Dependency', hint: 'Runtime dependency' },
      { value: 'devDependency', label: '🔧 Dev Dependency', hint: 'Development dependency' }
    ],
  });

  if (clack.isCancel(installType)) {
    clack.cancel('Operation cancelled.');
    return;
  }

  const customPackage: Package = {
    name: packageName as string,
    description: 'Custom package',
    category: 'Custom',
    installType: installType as 'dependency' | 'devDependency'
  };

  await installPackages([customPackage]);
}

async function bulkInstall(): Promise<void> {
  const packageNames = await clack.text({
    message: 'Enter package names separated by spaces:',
    placeholder: 'react redux axios...',
    validate: (value) => {
      if (!value) return 'At least one package name is required!';
      return;
    },
  });

  if (clack.isCancel(packageNames)) {
    clack.cancel('Operation cancelled.');
    return;
  }

  const installType = await clack.select({
    message: 'Install all as:',
    options: [
      { value: 'dependency', label: '📦 Dependencies', hint: 'Runtime dependencies' },
      { value: 'devDependency', label: '🔧 Dev Dependencies', hint: 'Development dependencies' }
    ],
  });

  if (clack.isCancel(installType)) {
    clack.cancel('Operation cancelled.');
    return;
  }

  const packages = (packageNames as string).split(' ').filter(name => name.trim()).map(name => ({
    name: name.trim(),
    description: 'Bulk install package',
    category: 'Bulk',
    installType: installType as 'dependency' | 'devDependency'
  }));

  await installPackages(packages);
}

async function installPackages(packages: Package[]): Promise<void> {
  const dependencies = packages.filter(pkg => pkg.installType === 'dependency');
  const devDependencies = packages.filter(pkg => pkg.installType === 'devDependency');

  try {
    // Install regular dependencies
    if (dependencies.length > 0) {
      const spinner = ora(`Installing ${dependencies.length} dependencies...`).start();
      const depNames = dependencies.map(pkg => pkg.name).join(' ');
      await execAsync(`npm install ${depNames}`);
      spinner.succeed(colors.green(`Installed dependencies: ${depNames}`));
    }

    // Install dev dependencies
    if (devDependencies.length > 0) {
      const spinner = ora(`Installing ${devDependencies.length} dev dependencies...`).start();
      const devDepNames = devDependencies.map(pkg => pkg.name).join(' ');
      await execAsync(`npm install --save-dev ${devDepNames}`);
      spinner.succeed(colors.green(`Installed dev dependencies: ${devDepNames}`));
    }

    // Show post-install messages
    const messagesPackages = packages.filter(pkg => pkg.postInstallMessage);
    if (messagesPackages.length > 0) {
      clack.log.info('📝 Post-install notes:');
      messagesPackages.forEach(pkg => {
        clack.log.info(colors.dim(`  ${pkg.name}: ${pkg.postInstallMessage}`));
      });
    }

    clack.outro(colors.green(`🎉 Successfully installed ${packages.length} package(s)!`));

  } catch (error) {
    clack.log.error(colors.red(`Installation failed: ${error instanceof Error ? error.message : 'Unknown error'}`));
    throw error;
  }
}

async function showProjectInfo(): Promise<void> {
  try {
    const packageJson = await fs.readJson('package.json');
    const dependencies = packageJson.dependencies || {};
    const devDependencies = packageJson.devDependencies || {};

    clack.log.info(colors.bold(`📦 Project: ${packageJson.name || 'Unknown'}`));
    clack.log.info(colors.dim(`Version: ${packageJson.version || '0.0.0'}`));

    if (Object.keys(dependencies).length > 0) {
      clack.log.info('\n' + colors.bold('📦 Dependencies:'));
      Object.entries(dependencies).forEach(([name, version]) => {
        clack.log.info(colors.dim(`  ${name}: ${version}`));
      });
    }

    if (Object.keys(devDependencies).length > 0) {
      clack.log.info('\n' + colors.bold('🔧 Dev Dependencies:'));
      Object.entries(devDependencies).forEach(([name, version]) => {
        clack.log.info(colors.dim(`  ${name}: ${version}`));
      });
    }

    const totalDeps = Object.keys(dependencies).length + Object.keys(devDependencies).length;
    clack.outro(colors.green(`Total packages: ${totalDeps}`));

  } catch (error) {
    clack.log.error(colors.red('Failed to read project information'));
    throw error;
  }
}

function getCategoryEmoji(category: string): string {
  const emojiMap: Record<string, string> = {
    'Frontend Framework': '⚡',
    'UI/CSS': '🎨',
    'State Management': '🗄️',
    'Backend': '🚀',
    'HTTP Client': '🌐',
    'Database': '💾',
    'Development': '🔧',
    'Build Tools': '⚒️',
    'Testing': '✅',
    'Utilities': '🛠️',
    'Custom': '📦',
    'Bulk': '📋'
  };
  return emojiMap[category] || '📦';
}
