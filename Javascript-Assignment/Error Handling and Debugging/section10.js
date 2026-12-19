// ===== Section 10: Debugging Strategy & Best Practices =====

// ---- Q1 ----
// Read the error message in the console carefully (error type, description and line number) before changing anything.

// ---- Q2 ----
// 1. Read the error message  - it tells the type of error, what is wrong and where.
// 2. Locate the line         - go to the reported line (and the lines just before it) so we look in the right place.
// 3. Understand the cause    - check spelling, brackets, values and logic so we fix the real problem, not a guess.
// 4. Fix the problem         - change one thing at a time so we know which change worked.
// 5. Test again              - run the code to confirm the error is gone and nothing else broke.

// ---- Q3 ----
console.log("--- Q3 ---");
// Broken:  console.log(totalMarks);  -> ReferenceError: totalMarks is not defined
// Step 1: read the error -> totalMarks is not defined.  Step 2: the variable was never declared.
// Step 3: declare and assign it before using it.
let totalMarks = 450;
console.log(totalMarks); // 450

// ---- Q4 ----
console.log("--- Q4 ---");
function validateMarks(marks) {
  if (marks < 0 || marks > 100) {
    throw new Error("Invalid marks: " + marks + ". Marks must be between 0 and 100.");
  }
  return "Valid marks: " + marks;
}
var inputs = [85, -10, 120];
for (var i = 0; i < inputs.length; i++) {
  try {
    console.log(validateMarks(inputs[i]));
  } catch (error) {
    console.log("Error: " + error.message);
  }
}

// ---- Q5 ----
console.log("--- Q5 ---");
function checkAge(age) {
  if (age < 16 || age > 60) {
    throw new Error("Invalid age: " + age + ". Age must be between 16 and 60.");
  }
  console.log("Age " + age + " is valid");
}
var ages = [25, 10];
for (var j = 0; j < ages.length; j++) {
  try {
    checkAge(ages[j]);
  } catch (error) {
    console.error(error.message);
  } finally {
    console.log("Process finished");
  }
}