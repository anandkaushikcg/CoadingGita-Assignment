// ===== Section 2: Types of Errors =====

// ---- Q1 ----
console.log("--- Q1 ---");
let a = 10;
let b = 20;
let average = a + b / 2;
console.log(average); // 20  (division first: 20/2 = 10, then 10 + 10)
// Logical error: the intended average (a + b) / 2 = 15 needs brackets.
console.log((a + b) / 2); // 15 (fixed)

// ---- Q2 ----
// Syntax Error : code breaks the language rules, so it never runs.            Example: let x = ;
// Runtime Error: code is valid but fails while running.                        Example: console.log(y); // y is not defined
// Logical Error: code runs without any error but gives a wrong result.        Example: average = a + b / 2

// ---- Q3 ----
console.log("--- Q3 ---");
// Program 1: Syntax Error (run through new Function so the file itself still runs)
try {
  new Function("let x = ;");
} catch (e) {
  console.log(e.name + ": " + e.message); // SyntaxError: Unexpected token ';'
}
// Program 2: ReferenceError
try {
  console.log(total);
} catch (e) {
  console.log(e.name + ": " + e.message); // ReferenceError: total is not defined
}

// ---- Q4 ----
console.log("--- Q4 ---");
// TypeError using null
try {
  let data = null;
  console.log(data.name);
} catch (e) {
  console.log(e.name + ": " + e.message); // TypeError: Cannot read properties of null (reading 'name')
}
// RangeError using toFixed()
try {
  let n = 3.14159;
  console.log(n.toFixed(101));
} catch (e) {
  console.log(e.name + ": " + e.message); // RangeError: toFixed() digits argument must be between 0 and 100
}

// ---- Q5 ----
console.log("--- Q5 ---");
let arr = [10, 20, 30, 40];
console.log("Wrong:");
for (let i = 1; i < arr.length; i++) { // starts at 1, so the first element is skipped
  console.log(arr[i]);               // 20 30 40
}
console.log("Correct:");
for (let i = 0; i < arr.length; i++) { // arrays start at index 0
  console.log(arr[i]);               // 10 20 30 40
}