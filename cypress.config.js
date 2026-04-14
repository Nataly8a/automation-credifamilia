const { defineConfig } = require("cypress");

module.exports = defineConfig({
  allowCypressEnv: false,

  e2e: {

    experimentalOriginDependencies: true,

    setupNodeEvents(on, config) {
      // implement node event listeners here
    },
    baseUrl: ("https://cdt.credifamilia.com/"),
  },

  


  
});
