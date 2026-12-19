// ===== Section 3: Reading Error Messages =====

// ---- Q1 ----
// Uncaught ReferenceError: discount is not defined
//     at script.js:9
// Error type  : ReferenceError
// Problem     : the variable "discount" is used but was never declared/defined
// Line number : 9 (file script.js)

// ---- Q2 ----
// Reading the full message tells us exactly what to fix instead of guessing. It gives:
//   1. The error TYPE (ReferenceError, TypeError, SyntaxError...), which shows the kind of problem.
//   2. The DESCRIPTION (e.g. "discount is not defined"), which shows what exactly went wrong.
//   3. The LOCATION (file name and line number), which shows where to look.

// ---- Q3 ----
console.log("--- Q3 ---");
try {
  console.log(price);
} catch (e) {
  console.log(e.name + ": " + e.message);
}
// Full message in Chrome:   Uncaught ReferenceError: price is not defined
//                               at script.js:1
// Error type  : ReferenceError
// Description : price is not defined
// Location    : script.js, line 1

// ---- Q4 ----
console.log("--- Q4 ---");
try {
  let user = null;
  console.log(user.name);
} catch (e) {
  console.log(e.name + ": " + e.message);
}
// Full message:  Uncaught TypeError: Cannot read properties of null (reading 'name')
//                    at script.js:3
// "Uncaught"                     -> the error was not handled by try...catch
// "TypeError"                    -> a value of the wrong type was used (null has no properties)
// "Cannot read properties of null" -> we tried to access a property on null
// "(reading 'name')"             -> the property we tried to read was "name"
// "at script.js:3"               -> the file and line number where it happened

// ---- Q5 ----
console.log("--- Q5 ---");
// Version with error. Message: Uncaught ReferenceError: totla is not defined
try {
  let total = 100;
  console.log(totla);
} catch (e) {
  console.log("Wrong -> " + e.name + ": " + e.message);
}
// Correct version
let total = 100;
console.log("Correct -> " + total);