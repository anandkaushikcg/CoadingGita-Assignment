// ===== Section 4: try...catch (Basic) =====

// ---- Q1 ----
console.log("--- Q1 ---");
try {
  console.log(studentName);
  console.log("This line will not run");
} catch (error) {
  console.log("Something went wrong");
}
console.log("Program continues");
// Output:
//   Something went wrong
//   Program continues

// ---- Q2 ----
// try...catch lets us run risky code and handle any error gracefully instead of letting the program crash.
// When an error occurs in the try block, the remaining statements inside try are skipped and control jumps to
// the catch block; the code after the whole try...catch continues to run normally.

// ---- Q3 ----
console.log("--- Q3 ---");
try {
  console.log(username);
} catch (error) {
  console.log("Username is not defined");
}

// ---- Q4 ----
console.log("--- Q4 ---");
try {
  let value = null;
  value.toUpperCase();
} catch (error) {
  console.log(error.message); // Cannot read properties of null (reading 'toUpperCase')
}

// ---- Q5 ----
console.log("--- Q5 ---");
try {
  let num = parseInt("Hello");
  if (isNaN(num)) {
    throw new Error("NaN result");   // parseInt doesn't throw by itself, so we throw to reach catch
  }
  console.log(num);
} catch (error) {
  console.log("Please enter a valid number");
}
console.log("Program continues after the error");

