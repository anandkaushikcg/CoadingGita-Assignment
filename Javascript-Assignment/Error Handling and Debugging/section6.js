// ===== Section 6: throw - Creating Your Own Errors =====

// ---- Q1 ----
console.log("--- Q1 ---");
try {
  throw "Invalid input";
} catch (error) {
  console.log("Caught:", error); // Caught: Invalid input
}

// ---- Q2 ----
// throw stops normal execution and raises an error on purpose, which is then handled by the nearest catch.
// A programmer should throw their own errors when JavaScript wouldn't complain but the data is invalid for the program
// (e.g. negative age, marks above 100, empty required field, divide by zero), so the problem is reported clearly.

// ---- Q3 ----
console.log("--- Q3 ---");
try {
  let marks = parseInt("ABC");
  if (isNaN(marks)) {
    throw "Invalid marks";
  }
  console.log(marks);
} catch (error) {
  console.log(error); // Invalid marks
}

// ---- Q4 ----
console.log("--- Q4 ---");
function divide(a, b) {
  if (b === 0) {
    throw "Cannot divide by zero";
  }
  return a / b;
}
try {
  console.log(divide(10, 0));
} catch (error) {
  console.log(error); // Cannot divide by zero
}

// ---- Q5 ----
console.log("--- Q5 ---");
function checkAge(age) {
  if (age < 0) {
    throw "Age cannot be negative";
  }
  if (age > 120) {
    throw "Age cannot be greater than 120";
  }
  return "Valid age: " + age;
}
var tests = [-5, 150];
for (var i = 0; i < tests.length; i++) {
  try {
    console.log(checkAge(tests[i]));
  } catch (error) {
    console.log(error);
  }
}
// Output: Age cannot be negative / Age cannot be greater than 120