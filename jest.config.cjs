module.exports = {
  testEnvironment: "jsdom",

  transform: {
    "^.+\\.[cm]?[jt]sx?$": "babel-jest",
  },

  // Permite transformar dependencias ESM, incluidas las de MSW.
  transformIgnorePatterns: [],

  setupFilesAfterEnv: [
    "<rootDir>/src/setupTests.cjs",
  ],

  testMatch: [
    "<rootDir>/src/**/*.test.js",
    "<rootDir>/src/**/*.test.jsx",
  ],

  collectCoverageFrom: [
    "src/**/*.{js,jsx}",
    "!src/**/*.test.{js,jsx}",
    "!src/main.jsx",
    "!src/mocks/**",
    "!src/setupTests.cjs",
  ],

  coverageDirectory: "coverage",

  coverageReporters: [
    "text",
    "html",
    "lcov",
    "json-summary",
  ],

  clearMocks: true,
};
