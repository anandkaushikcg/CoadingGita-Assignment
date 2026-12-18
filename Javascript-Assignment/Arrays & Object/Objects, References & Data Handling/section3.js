// ===== Section 3: Immutability & Mutability =====

// ---- Practical 1 ----
console.log("--- P1 ---");
var user = { name: "Meera" };
user.name = "Ananya";
console.log(user); // { name: 'Ananya' } -> objects are mutable

// ---- Practical 2 ----
console.log("--- P2 ---");
var colors = ["Red", "Blue"];
colors.push("Green");
console.log(colors); // [ 'Red', 'Blue', 'Green' ]

// ---- Practical 3 ----
console.log("--- P3 ---");
var student = { name: "Kunal", marks: 80 };
Object.freeze(student);
student.marks = 99;     // ignored (silently in non-strict mode)
student.city = "Surat"; // ignored
console.log(student);   // { name: 'Kunal', marks: 80 }

// ---- Practical 4 ----
console.log("--- P4 ---");
var numbers = [10, 20, 30];
Object.freeze(numbers);
try {
  numbers.push(40);     // throws TypeError on a frozen array
} catch (e) {
  console.log("push failed:", e.constructor.name);
}
numbers[0] = 100;       // ignored silently
console.log(numbers);   // [ 10, 20, 30 ]

// ---- Code 5 ----
console.log("--- Q5 ---");
var str = "Hello";
str[0] = "h";
console.log(str); // Hello (strings are immutable; the assignment is ignored)

// ---- Code 6 ----
console.log("--- Q6 ---");
var book = { title: "JS" };
Object.freeze(book);
book.title = "JavaScript";
book.pages = 300;
console.log(book); // { title: 'JS' }

// ---- Theory 7 ----
// Mutable data can be changed after creation (objects, arrays). Immutable data cannot be changed;
// any "change" creates a new value instead (strings, numbers, booleans).
// To make an object immutable use Object.freeze(obj): properties can't be added, changed or deleted.
// (Note: freeze is shallow, nested objects stay mutable unless frozen too.)