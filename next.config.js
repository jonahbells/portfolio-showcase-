const { PHASE_DEVELOPMENT_SERVER } = require("next/constants");

// Keep production checks from overwriting the running dev server's assets.
module.exports = (phase) => ({
  distDir: ".next"
});
