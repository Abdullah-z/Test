const obfuscatingTransformer = require("react-native-obfuscating-transformer");

const shouldObfuscate = (filename) => {
  // Obfuscate only these packages in node_modules
  const whitelistModules = ['some-private-module', 'another-module-you-own'];

  return (
    filename.includes('/src/') ||  // your app's source code
    whitelistModules.some(pkg => filename.includes(`node_modules/${pkg}`))
  );
};

module.exports = obfuscatingTransformer({
  obfuscatorOptions: {
    compact: true,
    controlFlowFlattening: true,
    deadCodeInjection: true,
    stringArray: true,
    rotateStringArray: true,
    stringArrayThreshold: 0.75,
  },
  filter: shouldObfuscate,
});
