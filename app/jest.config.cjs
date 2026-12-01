/** @type {import('jest').Config} */
module.exports = {
  testMatch: ['**/e2e/**/*.test.ts'],
  testTimeout: 30000,
  transform: {
    '^.+\\.ts$': ['ts-jest', { tsconfig: '<rootDir>/e2e/tsconfig.json' }],
  },
  setupFilesAfterEnv: ['<rootDir>/e2e/setup.ts'],
}
