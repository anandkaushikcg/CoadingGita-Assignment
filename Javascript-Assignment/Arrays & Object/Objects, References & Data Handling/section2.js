// ===== Section 2: Call by Value & Call by Reference (Call by Sharing) =====

// ---- Practical 1 ----
console.log("--- P1 ---");
function updateNumber(n) {
  n = 100;
}
var number = 10;
updateNumber(number);
console.log(number); // 10 (unchanged)

// ---- Practical 2 ----
console.log("--- P2 ---");
function updateStudent(s) {
  s.marks = 95;
}
var stud = { name: "Aman", marks: 60 };
updateStudent(stud);
console.log(stud); // { name: 'Aman', marks: 95 }

// ---- Practical 3 ----
console.log("--- P3 ---");
function addSkill(arr) {
  arr.push("JavaScript");
}
var skills = ["HTML", "CSS"];
addSkill(skills);
console.log(skills); // [ 'HTML', 'CSS', 'JavaScript' ]

// ---- Practical 4 ----
console.log("--- P4 ---");
function reassign(obj) {
  obj = { name: "New Object" };
}
var original = { name: "Original" };
reassign(original);
console.log(original); // { name: 'Original' } -> NOT changed

// ---- Code 5 ----
console.log("--- Q5 ---");
function change(x) {
  x = 200;
}
var num = 50;
change(num);
console.log(num); // 50

// ---- Code 6 ----
console.log("--- Q6 ---");
function update(obj) {
  obj.city = "Delhi";
}
var person = { city: "Jaipur" };
update(person);
console.log(person.city); // Delhi

// ---- Theory 7 ----
// JavaScript always passes a COPY of the argument's value to a function (call by value).
// For primitives that value is the data itself, so the original can't change.
// For objects/arrays that value is the reference (address), so the function gets a copy of the address.
// Through that copied address the function can modify the same object (mutation is visible outside),
// but reassigning the parameter only changes the local copy of the address, not the caller's variable.
// This behaviour is called "Call by Sharing".