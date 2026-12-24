// Use "before" task to ask user to select a preset (to skip questionnaire).
const semver = require('semver');

const PRESETS = {
  'default-esnext': ['app', 'vite', 'javascript', 'vitest'],
  'default-typescript': ['app', 'vite', 'typescript', 'vitest'],
  'minimal-esnext': ['app', 'vite', 'javascript', 'no-unit-tests', 'app-blank', 'css'],
  'minimal-typescript': ['app', 'vite', 'typescript', 'no-unit-tests', 'app-blank', 'css'],
  'lean-modern-frontend': ['app', 'vite', 'typescript', 'vitest', 'tailwindcss', 'storybook', 'app-min'],
  'default-esnext-plugin': ['plugin', 'vite', 'javascript', 'shadow-dom', 'vitest'],
  'default-typescript-plugin': ['plugin', 'vite', 'typescript', 'shadow-dom', 'vitest'],
};

const REQUIRE_NODEJS_VESION = "^22.22.2 || ^24.15.0 || >=26.0.0";

function isNodejsOutdated() {
  const version = process.version.slice(1);
  return !semver.satisfies(version, REQUIRE_NODEJS_VESION);
}

if (isNodejsOutdated()) {
  console.error(`\x1b[31mAurelia 2 requires at least Nodejs v22 (${REQUIRE_NODEJS_VESION}). Your Nodejs version is ${process.version}. Please install latest version from https://nodejs.org\x1b[0m`);
  process.exit(1);
}

const REMOVED_FEATURES = ['webpack', 'parcel', 'dumber', 'jest'];

module.exports = async function({unattended, preselectedFeatures, prompts, ansiColors}) {
  // don't ask when running in silent mode.
  if (unattended) {
    const cleanedFeatures = [];
    for (let feature of preselectedFeatures) {
      if (feature === 'babel') {
        console.warn("\x1b[33mChoice 'babel' was deprecated, it has been changed to 'javascript'.\x1b[0m");
        feature = 'javascript';
      }
      if (REMOVED_FEATURES.includes(feature)) {
        console.error(`\x1b[31mChoice '${feature}' was removed, please run custom mode again to view latest choices.\x1b[0m`);
        process.exit(1);
      }

      cleanedFeatures.push(feature);
    }
    return {
      silentQuestions: true, // skip following questionnaire
      preselectedFeatures: cleanedFeatures
    };
  }

  const preset = await prompts.select({
    message: 'Would you like to use the default setup or customize your choices?',
    choices: [
      {
        value: 'default-esnext',
        title: 'Default ESNext Aurelia 2 App',
        hint: 'Vite + Vitest, plain JavaScript with basic sample'
      }, {
        value: 'minimal-esnext',
        title: 'Minimal ESNext Aurelia 2 App',
        hint: 'Vite, plain JavaScript no tests, blank sample'
      }, {
        value: 'default-typescript',
        title: 'Default TypeScript Aurelia 2 App',
        hint: 'TypeScript + Vite + Vitest with basic sample'
      }, {
        value: 'minimal-typescript',
        title: 'Minimal TypeScript Aurelia 2 App',
        hint: 'TypeScript + Vite, no tests, blank sample'
      }, {
        value: 'lean-modern-frontend',
        title: 'Lean Modern Frontend',
        hint: 'TypeScript + Vite + Tailwind + Vitest + Storybook (app-min)'
      }, {
        value: 'default-esnext-plugin',
        title: 'Default ESNext Aurelia 2 Plugin',
        hint: 'A basic Aurelia 2 plugin project with plain JavaScript, Vite and ShadowDOM'
      }, {
        value: 'default-typescript-plugin',
        title: 'Default TypeScript Aurelia 2 Plugin',
        hint: 'A basic Aurelia 2 plugin project with TypeScript, Vite and ShadowDOM'
      }, {
        title: 'Custom Aurelia 2 Project',
        hint: 'Select bundler, transpiler, and more.'
      }
    ]
  });

  if (preset) {
    const features = PRESETS[preset];
    if (features) {
      return {
        silentQuestions: true, // skip following questionnaire
        preselectedFeatures: features
      };
    }
  }
};
