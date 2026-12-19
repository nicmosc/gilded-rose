# Gilded Rose

This is the Gilded Rose kata in TypeScript.

## Getting started

Install dependencies

```sh
npm install
```

## Run the tests from the Command-Line

Tests use Vitest, with coverage.

```sh
npm test
```

## Run the golden master script from the Command-Line

```sh
npx ts-node test/golden-master-text-test.ts
```

Or with number of days as args:
```sh
npx ts-node test/golden-master-text-test.ts 10
```

The approval test in `test/vitest/approvals.spec.ts` runs this script for 30 days and snapshots its output.

