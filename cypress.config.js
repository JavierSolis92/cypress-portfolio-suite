const { defineConfig } = require("cypress");

module.exports = defineConfig({
  allowCypressEnv: false,

  e2e: {
    blockHosts: ["*.optimizely.com"],
    setupNodeEvents(on, config) {
      
    },
  },
});
