// ===== Section 3: Changes Affect the Same Object =====

// ---- Q1 ----
console.log("--- Q1 ---");
var s1 = { name: "Arvind", marks: 78 };
var s2 = s1;
s2.marks = 90;
s1.name = "Arvind Patel";
console.log(s1); // { name: 'Arvind Patel', marks: 90 }
console.log(s2); // { name: 'Arvind Patel', marks: 90 }
// Both variables point to the same object, so both changes are visible through both variables.

// ---- Q2 ----
// A property change modifies the object in memory, not the variable. Every reference to that object sees the change.
// This shows only ONE object exists in memory; s1 and s2 are just two names (references) for it.

// ---- Q3 ----
console.log("--- Q3 ---");
var student = { name: "Chirag", marks: 85 };
var display = student;
student.name = "Chirag Shah";  // updated using student
display.marks = 95;            // updated using display
console.log(student); // { name: 'Chirag Shah', marks: 95 }

// ---- Q4 ----
console.log("--- Q4 ---");
var obj = { title: "Book", price: 100 };
var second = obj;
second.price = 150;                       // changes the ORIGINAL object (same reference)
second = { title: "Pen", price: 10 };     // second now points to a brand new object
console.log(obj);    // { title: 'Book', price: 150 }
console.log(second); // { title: 'Pen', price: 10 }
// Only "second.price = 150" affected the original object. Re-assigning second just moved the
// reference to a new object, so the original is no longer connected to second and stays unchanged.