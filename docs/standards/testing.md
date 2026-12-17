# Testing Standards

Applies to: `**/*.e2e.ts`, `**/*.spec.ts`, `**/*.test.ts`

## Testing Strategy & Structure

- The project uses Stencil **unit tests** and **e2e tests**.
- Tests are located in each component's directory inside a `test` folder.
- Prioritize **unit tests** for component logic and **e2e tests** for integration scenarios.
- All tests must follow Stencil's testing guidelines and use the `@stencil/core/testing` package.

## Running Tests

To run all tests:

```bash
npm run test
```

To run only unit tests:

```bash
npm run test:unit
```

To run only e2e tests:

```bash
npm run test:e2e
```

To run a specific test file:

```bash
# All tests:
npm run test <test-file-path>

# Unit tests:
npm run test:unit <test-file-path>

# E2E tests:
npm run test:e2e <test-file-path>
```

To run both unit and e2e tests for a specific component folder:

```bash
npm run test -- -- <componentFolder>
```

## Constraints & Workarounds

### Do Not Use Fake Timers

> Stencil cannot run tests using fake timers, so **DO NOT USE fake timers in tests**.
> Reference: https://github.com/stenciljs/core/issues/3292

A workaround is currently implemented in `<rootDir>/jest.setup.ts`, mocking `setTimeout` and `setInterval` functions.
