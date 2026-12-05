// Reads app.json. With SINGLE_BUNDLE=1 (npm run build:hosted) the web build is one
// bundle with no lazy-loaded route chunks, so it can be hosted from any folder.
module.exports = ({ config }) =>
  process.env.SINGLE_BUNDLE
    ? {
        ...config,
        plugins: config.plugins.map((p) => (p === 'expo-router' ? ['expo-router', { asyncRoutes: false }] : p)),
      }
    : config;
