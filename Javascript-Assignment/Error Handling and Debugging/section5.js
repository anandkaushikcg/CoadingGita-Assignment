// ===== Section 5: try...catch...finally =====

// ---- Q1 ----
console.log("--- Q1 ---");
function test() {
  try {
    return "From try";
  } finally {
    console.log("Finally runs");
  }
}
console.log(test());
// Output:
//   Finally runs
//   From try
// The finally block runs before the function actually returns, so "Finally runs" prints first.

// ---- Q2 ----
// finally is used for code that must ALWAYS run (cleanup such as closing a file/connection, hiding a loader, printing a final message),
// whether the try succeeded, an error occurred, or the function returned.
// If try has a return, the finally block still runs first, and then the value is returned.
// If catch re-throws an error, finally still runs before the error moves outward.

// ---- Q3 ----
console.log("--- Q3 ---");
function getValue() {
  try {
    return 42;
  } finally {
    console.log("Cleanup done");
  }
}
console.log(getValue());
// Output order: Cleanup done -> 42

// ---- Q4 ----
console.log("--- Q4 ---");
try {                               // outer try only so this file keeps running
  try {
    console.log("1. try block");
    undefinedFunction();
  } catch (error) {
    console.log("2. catch block: " + error.message);
    throw error;                    // re-throw
  } finally {
    console.log("3. finally block still runs");
  }
} catch (e) {
  console.log("4. outer catch received: " + e.name);
}
// Output order: 1 -> 2 -> 3 -> 4

// ---- Q5 ----
console.log("--- Q5 ---");
try {
  console.log("Task started");
  let obj = undefined;
  console.log(obj.value);           // causes TypeError
} catch (error) {
  console.log("Error caught: " + error.message);
} finally {
  console.log("Task finished");     // appears in all cases
}