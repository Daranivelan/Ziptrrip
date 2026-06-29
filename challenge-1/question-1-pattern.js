/**
 * Question 1: Print pattern for input n
 * Example n=4:
 * 1
 * 21
 * 321
 * 4321
 */

// Approach 1: Nested loops
function printPatternNestedLoops(n) {
  for (let row = 1; row <= n; row++) {
    let line = "";
    for (let col = row; col >= 1; col--) {
      line += col;
    }
    console.log(line);
  }
}

// Approach 2: Array join
function printPatternArrayJoin(n) {
  for (let row = 1; row <= n; row++) {
    const line = Array.from({ length: row }, (_, i) => row - i).join("");
    console.log(line);
  }
}

// Approach 3: Using reduce to build each line
function printPatternReduce(n) {
  Array.from({ length: n }, (_, i) => i + 1).forEach((row) => {
    const line = [...Array(row)].reduce((acc, _, idx) => acc + (row - idx), "");
    console.log(line);
  });
}

const n = Number(process.argv[2]) || 5;

console.log("--- Approach 1: Nested loops ---");
printPatternNestedLoops(n);

console.log("\n--- Approach 2: Array join ---");
printPatternArrayJoin(n);

console.log("\n--- Approach 3: Reduce ---");
printPatternReduce(n);
