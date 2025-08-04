import type { JestConfigWithTsJest } from 'ts-jest';

const config: JestConfigWithTsJest = {
    roots: ["<rootDir>/src"],
    collectCoverageFrom: [
      '<rootDir>/src/**/*.ts',
      '!<rootDir>/src/index.ts',
    ],
    coverageDirectory: "coverage",
    testEnvironment: "node",
    transform: {
        "^.+\\.ts$": "ts-jest",
    },
}

export default config
