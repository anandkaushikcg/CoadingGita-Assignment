// ===== Section 1: Reference Datatype & Value Datatype =====

// ---- Practical 1 ----
console.log("--- P1 ---");
var score = 85;
var newScore = score;
newScore = 95;
console.log(score);    // 85
console.log(newScore); // 95

// ---- Practical 2 ----
console.log("--- P2 ---");
var student = { name: "Chetan", age: 21 };
var temp = student;
temp.name = "Rahul";
console.log(student); // { name: 'Rahul', age: 21 }
console.log(temp);    // { name: 'Rahul', age: 21 }

// ---- Practical 3 ----
console.log("--- P3 ---");
var marks = [70, 80, 90];
var copyMarks = marks;
copyMarks.push(95);
console.log(marks);     // [ 70, 80, 90, 95 ]
console.log(copyMarks); // [ 70, 80, 90, 95 ]

// ---- Practical 4 ----
console.log("--- P4 ---");
var city = "Pune";
var newCity = city;
newCity = "Mumbai";
console.log(city);    // Pune
console.log(newCity); // Mumbai

// ---- Code 5 ----
console.log("--- Q5 ---");
var a = 40;
var b = a;
b = 60;
console.log(a); // 40
console.log(b); // 60
// Numbers are value types: b gets its own copy of 40, so changing b does not affect a.


console.log("--- Q6 ---");
var obj1 = { name: "Priya" };
var obj2 = obj1;
obj2.name = "Sneha";
console.log(obj1.name); // Sneha (both variables refer to the same object)


// Value datatypes (number, string, boolean, null, undefined, symbol, bigint) store the actual value,
// and assignment copies that value, so the copies are independent.
//   Example: var x = 5; var y = x; y = 10;  // x is still 5
// Reference datatypes (objects, arrays, functions) store an address pointing to the data in memory,
// and assignment copies the address, so both variables share the same data.
//   Example: var o1 = {n: 1}; var o2 = o1; o2.n = 9;  // o1.n is also 9