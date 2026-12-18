// ===== Section 4: Useful Object Built-in Methods =====

// ---- Practical 1 ----
console.log("--- P1 ---");
var student = { name: "Riya", age: 20, course: "CSE" };
console.log(Object.keys(student)); // [ 'name', 'age', 'course' ]

// ---- Practical 2 ----
console.log("--- P2 ---");
console.log(Object.values(student)); // [ 'Riya', 20, 'CSE' ]

// ---- Practical 3 ----
console.log("--- P3 ---");
var entries = Object.entries(student);
for (var i = 0; i < entries.length; i++) {
  console.log(entries[i][0] + ": " + entries[i][1]);
}

// ---- Practical 4 ----
console.log("--- P4 ---");
var o1 = { name: "Arjun", age: 22 };
var o2 = { city: "Surat", course: "IT" };
var merged = Object.assign({}, o1, o2);
console.log(merged); // { name: 'Arjun', age: 22, city: 'Surat', course: 'IT' }

// ---- Code 5 ----
console.log("--- Q5 ---");
var car = {
  brand: "Tata",
  model: "Nexon",
  info: function () {
    console.log(this.brand + " " + this.model);
  }
};
car.info(); // Tata Nexon

// ---- Code 6 ----
console.log("--- Q6 ---");
var user = { name: "Rohan", age: 22 };
console.log("name" in user); // true
console.log("city" in user); // false

// ---- Theory 7 ----
// Inside an object method, "this" refers to the object that called the method.
// It lets the method access the object's own properties.
// Example: in car.info() above, this = car, so this.brand is "Tata" and this.model is "Nexon".