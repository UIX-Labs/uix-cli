#!/usr/bin/env node

const { showAnimatedUIXLogo, typewriterUIXLogo, showStaticUIXLogo } = require('./dist/utils/svg-logo-animation.js');

async function sleep(ms) {
  return new Promise(resolve => setTimeout(resolve, ms));
}

async function demoLogos() {
  console.log('🎨 UIX CLI Logo Animation Showcase\n');

  // Demo 1: SVG Animation Effect
  console.log('1️⃣  SVG Progressive Build Animation:');
  await showAnimatedUIXLogo('svg', {
    speed: 100,
    useGradient: true,
    showSubtitle: true
  });

  await sleep(2000);
  console.clear();

  // Demo 2: Typewriter Effect
  console.log('2️⃣  Typewriter Effect:');
  await typewriterUIXLogo(80, 'gradient');

  await sleep(2000);
  console.clear();

  // Demo 3: Matrix Reveal Effect
  console.log('3️⃣  Matrix Reveal Effect:');
  await showAnimatedUIXLogo('matrix', {
    duration: 2000
  });

  await sleep(2000);
  console.clear();

  // Demo 4: Progressive Build Effect
  console.log('4️⃣  Progressive Build Effect:');
  await showAnimatedUIXLogo('progressive', {
    speed: 60
  });

  await sleep(2000);
  console.clear();

  // Demo 5: Static Logo with Gradient
  console.log('5️⃣  Static Logo with Gradient Colors:');
  showStaticUIXLogo('gradient');
  console.log('\n    Organization Toolkit\n');

  await sleep(2000);
  console.clear();

  // Demo 6: Mono Static Logo
  console.log('6️⃣  Static Logo (Monochrome):');
  showStaticUIXLogo('mono');
  console.log('\n    Organization Toolkit\n');

  await sleep(2000);
  console.clear();

  // Final showcase - Fast typewriter
  console.log('🎉 Final Showcase - Fast Typewriter:');
  await typewriterUIXLogo(40, 'neon');

  console.log('✨ Logo Animation Demo Complete! ✨\n');
  console.log('💡 Tips:');
  console.log('  • Set UIX_LOGO_STYLE=fast for quick startup');
  console.log('  • Set UIX_LOGO_STYLE=matrix for fun demos');
  console.log('  • Set UIX_LOGO_STYLE=minimal for development');
  console.log('  • Use NODE_ENV=development for fast logo by default\n');

  console.log('🚀 Your UIX CLI is ready to use!');
  console.log('   Run: npx uix-cli --help\n');
}

async function main() {
  try {
    await demoLogos();
  } catch (error) {
    console.error('❌ Demo failed:', error.message);
    process.exit(1);
  }
}

// Handle Ctrl+C gracefully
process.on('SIGINT', () => {
  console.log('\n\n👋 Demo cancelled. Thanks for watching!');
  process.exit(0);
});

if (require.main === module) {
  main();
}

module.exports = { demoLogos };
