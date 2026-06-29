/**
 * Question 3: Remove duplicates from array, preserve first-occurrence order
 */

const input = [1, 2, 3, 6, 4, 3, 7, 4, 2, 6, 8, 2, 5, 9, 0, 1];

const expected = [1, 2, 3, 6, 4, 7, 8, 5, 9, 0];

// Approach 1: Set (preserves insertion order in modern JS)
function uniqueSet(arr) {
  return [...new Set(arr)];
}

// Approach 2: filter + indexOf
function uniqueFilterIndexOf(arr) {
  return arr.filter((item, index) => arr.indexOf(item) === index);
}

// Approach 4: for loop with includes
function uniqueForLoop(arr) {
  const result = [];
  for (const item of arr) {
    if (!result.includes(item)) {
      result.push(item);
    }
  }
  return result;
}

function assertEqual(label, result) {
  const pass = JSON.stringify(result) === JSON.stringify(expected);
  console.log(`${label}:`, result, pass ? "✓" : "✗");
}

console.log("Input:", input);
console.log("Expected:", expected);
console.log("");
assertEqual("Approach 1 (Set)", uniqueSet(input));
assertEqual("Approach 2 (filter + indexOf)", uniqueFilterIndexOf(input));
assertEqual("Approach 4 (for loop)", uniqueForLoop(input));
