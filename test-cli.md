# Testing UIX CLI 🧪

This guide shows how to test the UIX CLI tool locally and verify all functionality works correctly.

## Prerequisites

Make sure you have:
- Built the project: `npm run build`
- Linked the CLI: `npm link`

## Quick Test Commands

### 1. Test CLI Installation
```bash
# Check if CLI is properly linked
uix --version
uix --help
```

### 2. Test Interactive Mode
```bash
# Run without arguments to see main menu
uix
```

### 3. Test Boilerplate Command
```bash
# Test boilerplate cloning (will show available templates)
uix boilerplate
# or use alias
uix bp
```

### 4. Test Package Command
```bash
# Test package management
uix package
# or use alias
uix pkg
```

## Detailed Testing Scenarios

### Test Boilerplate Cloning

1. **Create a test directory**
   ```bash
   mkdir ~/test-uix-cli
   cd ~/test-uix-cli
   ```

2. **Run boilerplate command**
   ```bash
   uix boilerplate
   ```

3. **Follow the prompts**
   - Select a boilerplate (e.g., "React TypeScript Starter")
   - Enter a folder name (e.g., "my-test-app")
   - Confirm the operation

4. **Verify results**
   ```bash
   ls -la
   cd my-test-app
   ls -la
   cat package.json
   cat README.md
   ```

### Test Package Management

1. **In an empty directory**
   ```bash
   mkdir ~/test-package-install
   cd ~/test-package-install
   uix package
   ```
   - Should prompt to initialize project
   - Select "Yes" to create package.json

2. **In an existing project**
   ```bash
   cd my-test-app  # from previous test
   uix package
   ```
   - Select "Browse Popular Packages"
   - Choose a category (e.g., "UI/CSS")
   - Select packages to install
   - Verify installation

3. **Test search functionality**
   ```bash
   uix package
   ```
   - Select "Search & Install Package"
   - Enter a package name (e.g., "axios")
   - Choose dependency type
   - Verify installation

### Test Error Handling

1. **Test cancellation**
   ```bash
   uix boilerplate
   ```
   - Press `Ctrl+C` or `ESC` to cancel
   - Should exit gracefully

2. **Test invalid input**
   ```bash
   uix boilerplate
   ```
   - Try entering invalid folder names with special characters
   - Should show validation errors

3. **Test existing folder**
   ```bash
   uix boilerplate
   ```
   - Try to create a folder that already exists
   - Should show error message

## Development Testing

### Test During Development
```bash
# Run in development mode
npm run dev

# Test specific commands in dev mode
npm run dev boilerplate
npm run dev package
```

### Test Built Version
```bash
# Build and test
npm run build
node dist/index.js --help
node dist/index.js boilerplate
```

## Manual Testing Checklist

- [ ] CLI starts without errors
- [ ] Help text displays correctly
- [ ] Interactive menu appears and works
- [ ] Boilerplate command shows available templates
- [ ] Folder name validation works
- [ ] Repository cloning works (note: will fail with fake repos)
- [ ] Package command shows categories
- [ ] Package installation works
- [ ] Project info display works
- [ ] Error messages are helpful
- [ ] Cancellation works properly (Ctrl+C, ESC)
- [ ] Colors and formatting look good
- [ ] All aliases work (bp, pkg)

## Simulating Real Usage

### Test Complete Workflow
```bash
# 1. Create new project from boilerplate
mkdir ~/real-test && cd ~/real-test
uix boilerplate
# Select React TypeScript Starter → my-react-app

# 2. Navigate to project
cd my-react-app

# 3. Add packages
uix package
# Browse Popular Packages → UI/CSS → Select Tailwind CSS

# 4. Check project info
uix package
# Select "Project Info"

# 5. Install more packages
uix package
# Search & Install → axios → dependency
```

## Testing with Different Environments

### Test in Different Directories
```bash
# Test in user home
cd ~
uix --help

# Test in system temp
cd /tmp
uix package

# Test in nested directory
mkdir -p test/deep/nested
cd test/deep/nested
uix boilerplate
```

## Cleanup After Testing

```bash
# Remove test directories
rm -rf ~/test-uix-cli
rm -rf ~/test-package-install
rm -rf ~/real-test

# Unlink CLI if needed
npm unlink -g uix-cli
```

## Expected Behaviors

### ✅ What Should Work
- All commands execute without crashes
- Interactive prompts respond properly
- Validation messages are clear
- Colors and formatting display correctly
- Help text is accurate
- Error handling is graceful

### ⚠️ What Might Fail (and that's okay)
- Repository cloning (using fake GitHub URLs)
- Network-dependent operations
- Package installations in restricted environments

### 🐛 What Should Never Happen
- Crashes without error messages
- Hanging processes
- Corrupted output
- Security vulnerabilities

## Performance Testing

```bash
# Test CLI startup time
time uix --help

# Test with large package lists
# (The CLI should handle the predefined package list quickly)
```

## Automation Testing Script

Save this as `test-runner.sh`:

```bash
#!/bin/bash
set -e

echo "🧪 Testing UIX CLI..."

# Test basic functionality
echo "Testing --version..."
uix --version

echo "Testing --help..."
uix --help > /dev/null

echo "Testing boilerplate help..."
uix boilerplate --help > /dev/null || true

echo "Testing package help..."
uix package --help > /dev/null || true

echo "✅ Basic tests passed!"
echo "Run manual interactive tests for complete verification."
```

Run with:
```bash
chmod +x test-runner.sh
./test-runner.sh
```

## Notes

- Replace GitHub URLs in boilerplate.ts with real repositories before production use
- Test thoroughly in different terminal environments
- Consider adding unit tests for critical functions
- Test with different Node.js versions if supporting multiple versions
