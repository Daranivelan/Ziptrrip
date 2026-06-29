/**
 * Question 2: Reverse characters in a string
 * Input:  "Bhaskara"
 * Output: "araksahB"
 */

const input = process.argv[2] || "Bhaskara";

// Approach 1: split, reverse, join
function reverseSplitReverseJoin(str) {
  return str.split("").reverse().join("");
}

// Approach 2: for loop (manual)
function reverseForLoop(str) {
  let result = "";
  for (let i = str.length - 1; i >= 0; i--) {
    result += str[i];
  }
  return result;
}

// Approach 3: reduce
function reverseReduce(str) {
  return [...str].reduce((acc, char) => char + acc, "");
}

// Approach 6: spread operator
function reverseSpread(str) {
  return [...str].reverse().join("");
}

console.log("Input:", input);
console.log("Approach 1 (split/reverse/join):", reverseSplitReverseJoin(input));
console.log("Approach 2 (for loop):", reverseForLoop(input));
console.log("Approach 3 (reduce):", reverseReduce(input));
console.log("Approach 6 (spread):", reverseSpread(input));
