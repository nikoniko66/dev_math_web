import { Fraction } from "./fraction";
import { determinant } from "./determinant";

function m(rows: (string | number)[][]): Fraction[][] {
  return rows.map((row) => row.map((v) => Fraction.parse(String(v))));
}

function eq(result: Fraction, expected: string): boolean {
  const exp = Fraction.parse(expected);
  return result.n === exp.n && result.d === exp.d;
}

const tests: { input: (string | number)[][]; expected: string }[] = [
  { input: [[1, 2], [3, 4]], expected: "-2" },
  { input: [[1, 2, 3], [4, 5, 6], [7, 8, 10]], expected: "-3" },
  { input: [[2, 0, 1], [3, 0, 0], [5, 1, 1]], expected: "3" },
  { input: [["1/2", 1], [1, "1/2"]], expected: "-3/4" },
  { input: [[1, 1, 1], [1, 2, 3], [1, 4, 9]], expected: "2" },
  // sign bug test
  { input: [[34, 43, 43], [43, 43, 5], [325, 6, 3]], expected: "-522137" },
];

let passed = 0;
let failed = 0;

for (const { input, expected } of tests) {
  const result = determinant(m(input));
  const ok = eq(result.value, expected);
  if (ok) {
    console.log(`✓ det = ${result.value.toString()}`);
    passed++;
  } else {
    console.error(`✗ expected ${expected}, got ${result.value.toString()}`);
    failed++;
  }
}

// Check step 5 of the sign bug case has no double-sign patterns
const signTestResult = determinant(m([[34, 43, 43], [43, 43, 5], [325, 6, 3]]));
const step5 = signTestResult.steps[4]?.latex ?? "";
const hasDoubleSign = step5.includes("- -") || step5.includes("+ -") || step5.includes("- +");
if (hasDoubleSign) {
  console.error(`✗ double sign detected in step5: ${step5}`);
  failed++;
} else {
  console.log(`✓ no double sign in step5: ${step5}`);
  passed++;
}

console.log(`\n${passed} passed, ${failed} failed`);
if (failed > 0) process.exit(1);
