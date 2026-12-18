// ===== Section 2: Objects Are Stored by Reference =====

// ---- Q1 ----
console.log("--- Q1 ---");
var student1 = { name: "Arvind", age: 18 };
var student2 = student1;
student2.name = "Chetan";
console.log(student1.name); // Chetan
console.log(student2.name); // Chetan

// ---- Q2 ----
// The object { name, age } is created once in heap memory. student1 stores the address of that object.
// "var student2 = student1" copies the address (not the object), so both variables hold the same address.
// Hence both point to the same data, and a change through either is visible through the other.

// ---- Q3 ----
console.log("--- Q3 ---");
var profile = { name: "Vikram", age: 19, course: "CSE" };
var ref2 = profile;
var ref3 = profile;
ref3.course = "IT";
console.log(profile); // { name: 'Vikram', age: 19, course: 'IT' }

// ---- Q4 ----
console.log("--- Q4 ---");
var car = { brand: "Honda", model: "City", year: 2020 };
var r1 = car;
var r2 = car;
var r3 = car;
r1.brand = "Toyota";
r2.model = "Innova";
r3.year = 2024;
console.log(r1); // { brand: 'Toyota', model: 'Innova', year: 2024 }