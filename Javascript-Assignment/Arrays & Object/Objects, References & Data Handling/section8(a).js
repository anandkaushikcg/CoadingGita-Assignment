// ===== Section 8: Nested Objects, Arrays of Objects & Complex Structures =====

// ---- Practical 1 ----
console.log("--- P1 ---");
var student = { name: "Rohan", address: { city: "Pune", pincode: 411001 } };
console.log(student.address.city); // Pune

// ---- Practical 2 ----
console.log("--- P2 ---");
var students = [
  { name: "Meera", marks: 88 },
  { name: "Kabir", marks: 76 },
  { name: "Isha", marks: 69 }
];
console.log(students[1].name); // Kabir

// ---- Practical 3 ----
console.log("--- P3 ---");
students.push({ name: "Ananya", marks: 92 });
students[0].marks = 90;
console.log(students);

// ---- Practical 4 ----
console.log("--- P4 ---");
var batch = {
  batchName: "Batch A",
  students: [
    { name: "Dev", marks: 80 },
    { name: "Tina", marks: 85 }
  ]
};
console.log(batch.students[0].name); // Dev

// ---- Code 5 ----
console.log("--- Q5 ---");
var s5 = { name: "Rohan", address: { city: "Pune", pincode: 411001 } };
console.log(s5.address.city); // Pune
s5.address.city = "Mumbai";
console.log(s5.address.city); // Mumbai

// ---- Code 6 ----
console.log("--- Q6 ---");
var list = [
  { name: "Meera", marks: 88 },
  { name: "Kabir", marks: 76 }
];
list.push({ name: "Ananya", marks: 92 });
console.log(list[2].name); // Ananya

// ---- Theory 7 ----
// A nested object is an object that has another object (or array) as the value of one of its properties,
// e.g. student.address.city. An array of objects stores many similar records in one list.
// Real-life example: an e-commerce site keeps products as
//   [ { name: "Laptop", price: 50000 }, { name: "Mobile", price: 20000 } ]
// and loops over it to display, filter or sort the products.