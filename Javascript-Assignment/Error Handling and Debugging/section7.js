// ===== Section 7: The Error Object =====

// ---- Q1 ----
console.log("--- Q1 ---");
try {
  console.log(x);
} catch (e) {
  console.log(e.name);    // ReferenceError
  console.log(e.message); // x is not defined
}

// ---- Q2 ----
// The Error object describes what went wrong. Main properties:
//   name    : the type of error (ReferenceError, TypeError, RangeError, SyntaxError...)
//   message : a human-readable description of the problem
//   stack   : the call stack showing the file and line number where it happened (useful for debugging)

// ---- Q3 ----
console.log("--- Q3 ---");
try {
  let items = undefined;
  items.push(1);
} catch (error) {
  console.log("Error name   : " + error.name);
  console.log("Error message: " + error.message);
}

// ---- Q4 ----
console.log("--- Q4 ---");
try {
  (25.5).toFixed(200);
} catch (error) {
  console.log("Error name   : " + error.name);    // RangeError
  console.log("Error message: " + error.message); // toFixed() digits argument must be between 0 and 100
}

// ---- Q5 ----
console.log("--- Q5 ---");
try {
  console.log(missingVariable);           // ReferenceError: variable does not exist
} catch (error) {
  console.log(error.name + " -> " + error.message);
}
try {
  let obj = null;
  console.log(obj.age);                   // TypeError: variable exists but has the wrong value/type
} catch (error) {
  console.log(error.name + " -> " + error.message);
}
// Difference: ReferenceError = something is not defined at all; TypeError = something exists but is used incorrectly.