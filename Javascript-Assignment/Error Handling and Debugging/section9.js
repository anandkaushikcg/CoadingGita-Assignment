// ===== Section 9: Common Beginner Mistakes =====

// ---- Q1 ----
console.log("--- Q1 ---");
try {
  let userName = "Aarav";
  console.log(username);
} catch (e) {
  console.log(e.name + ": " + e.message); // ReferenceError: username is not defined
}
// JavaScript is case-sensitive: userName and username are different names.

// ---- Q2 ----
// Common mistakes:
//  1. Spelling mistakes / wrong capitalization in variable or function names -> JS is case-sensitive, so the name isn't found.
//  2. Missing brackets, quotes or parentheses -> the code breaks syntax rules (SyntaxError).
//  3. Using a variable before declaring it -> ReferenceError.
//  4. Using = instead of == / === in conditions -> assigns instead of compares.
//  5. Off-by-one errors in loops (wrong start/end index) -> elements skipped or undefined printed.
//  6. Forgetting to call a function (missing ()) or calling one that doesn't exist -> nothing happens / error.
//  7. Not reading the console error message -> wasting time guessing.

// ---- Q3 ----
console.log("--- Q3 ---");
let firstName = "Aarav";
console.log(firstName); // fixed: firstname -> firstName

// ---- Q4 ----
console.log("--- Q4 ---");
let scores = [70, 80, 90];
console.log("Wrong version output:");
for (let i = 1; i <= scores.length; i++) {
  console.log(scores[i]); // 80, 90, undefined (skips first, goes past the end)
}
console.log("Corrected version output:");
for (let i = 0; i < scores.length; i++) {
  console.log(scores[i]); // 70, 80, 90
}

// ---- Q5 ----
console.log("--- Q5 ---");
// Broken version (spelling mistake + missing bracket):
//   function greet(name) {
//     console.log("Hello " + nmae;
//   }
//   greet("Aarav");
// Showing the error without crashing this file:
try {
  new Function('function greet(name) { console.log("Hello " + nmae; } greet("Aarav");');
} catch (e) {
  console.log(e.name + ": " + e.message); // SyntaxError (missing closing bracket)
}
// Fully corrected version:
function greet(name) {
  console.log("Hello " + name);
}
greet("Aarav"); // Hello Aarav