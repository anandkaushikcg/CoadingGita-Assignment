// ===== Section 1: What is an Error? =====
// NOTE: Programs that would crash are wrapped in try...catch here so the whole file can run.
// The "Output when run directly" comments show what you'd see in the console without try...catch.

// ---- Q1 ----
// Output when run directly:
//   Start
//   Uncaught ReferenceError: studentName is not defined
// "End" is never printed because the error stops the program.
console.log("--- Q1 ---");
try {
  console.log("Start");
  console.log(studentName);
  console.log("End");
} catch (e) {
  console.log(e.name + ": " + e.message);
}

// ---- Q2 ----
// An error is a problem in the code that stops it from running correctly (a mistake in syntax, a missing
// variable/function, a wrong operation or wrong logic). JavaScript reports it in the console and usually stops the program.
// Every programmer must learn to find and fix errors because errors are unavoidable, and finding/fixing them
// quickly is what makes programs reliable and saves time.

// ---- Q3 ----
// Output when run directly:
//   Application started
//   Uncaught ReferenceError: score is not defined
//   (and "Application ended" is never printed)
console.log("--- Q3 ---");
try {
  console.log("Application started");
  console.log(score);
  console.log("Application ended");
} catch (e) {
  console.log(e.name + ": " + e.message);
}

// ---- Q4 ----
console.log("--- Q4 ---");
// Wrong version
try {
  let myName = "Chetan";
  console.log(myNmae); // wrong spelling
} catch (e) {
  console.log("Wrong version -> " + e.name + ": " + e.message); // ReferenceError: myNmae is not defined
}
// Correct version
let myName = "Chetan";
console.log("Correct version -> " + myName);

// ---- Q5 ----
console.log("--- Q5 ---");
// Wrong version. Full message in Chrome: "Uncaught ReferenceError: displayResult is not defined"
try {
  displayResult();
} catch (e) {
  console.log("Wrong version -> " + e.name + ": " + e.message);
}
// Fixed version: define the function before calling it
function displayResult() {
  console.log("Result displayed successfully");
}
displayResult();