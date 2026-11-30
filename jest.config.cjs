module.exports = {
  testEnvironment: "jest-fixed-jsdom",
  testEnvironmentOptions: { customExportConditions: [""] },
  setupFilesAfterEnv: ["<rootDir>/src/setupTests.js"],
  transform: { "^.+\\.[jt]sx?$": "babel-jest" },
  collectCoverageFrom: [
    "src/**/*.{js,jsx}",
    "!src/main.jsx",
    "!src/setupTests.js",
    "!src/mocks/**",
    "!src/**/*.test.{js,jsx}",
  ],
  coverageThreshold: {
    global: { statements: 50, functions: 50, lines: 50 },
  },
};