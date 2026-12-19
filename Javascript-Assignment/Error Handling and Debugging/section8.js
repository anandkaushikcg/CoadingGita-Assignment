// ===== Section 8: Debugging Techniques =====

// ---- Q1 ----
console.log("--- Q1 ---");
console.log("Total calculated");   // normal message
console.warn("Value is missing");  // yellow warning
console.error("Calculation failed"); // red error
// Console shows: "Total calculated" (plain), "Value is missing" (yellow warning), "Calculation failed" (red error).

// ---- Q2 ----
// console.log()  : normal information / tracking values while running.
// console.warn() : something may be wrong but the program can continue (missing optional value, deprecated usage).
// console.error(): a serious problem or failure (calculation failed, invalid data).
// debugger       : a statement that pauses the code at that line when DevTools is open, so we can inspect variables
//                  and step through the code line by line.

// ---- Q3 ----
console.log("--- Q3 ---");
var total = 0;
console.log("Start, total =", total);
total = total + 45;
console.log("After adding 45, total =", total);
total = total + 55;
console.log("After adding 55, total =", total);
total = total + 65;
console.log("After adding 65, final total =", total); // 165

// ---- Q4 ----
console.log("--- Q4 ---");
var email = "";
if (email === "") {
  console.warn("Email is missing, using default value");
}
var amount = 100;
var people = 0;
if (people === 0) {
  console.error("Serious problem: cannot split " + amount + " among 0 people");
}

// ---- Q5 ----
console.log("--- Q5 ---");
function calculateBill(price, qty) {
  var total = price * qty;
  debugger;                // execution pauses here when DevTools is open
  return total;
}
console.log(calculateBill(250, 3)); // 750
