// Jest Runner anchors Vitest's -t filter with "^", but Vitest 0.28 prefixes every
// full test name with a space, so the anchored filter never matches and all tests
// are reported as skipped. Allow leading whitespace, then hand over to Vitest.
// Safe to delete once Vitest is upgraded.
const args = process.argv;

for (let i = 0; i < args.length; i++) {
  if (args[i] === "-t" || args[i] === "--testNamePattern") {
    if (args[i + 1]?.startsWith("^")) {
      args[i + 1] = "^\\s*" + args[i + 1].slice(1);
    }
  } else if (args[i].startsWith("--testNamePattern=^")) {
    args[i] = "--testNamePattern=^\\s*" + args[i].slice("--testNamePattern=^".length);
  }
}

await import("../node_modules/vitest/vitest.mjs");
