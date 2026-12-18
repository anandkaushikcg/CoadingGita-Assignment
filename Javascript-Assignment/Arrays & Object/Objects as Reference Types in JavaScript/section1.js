// ===== Section 1: Primitive Types vs Reference Types =====

// ---- Q1 ----
console.log("--- Q1 ---");
var x = 50;
var y = x;
y = 100;
console.log(x); // 50
console.log(y); // 100
// Explanation: x holds the primitive value 50, and y gets its own separate copy, so changing y never touches x.

// ---- Q2 ----
// Primitives (number, string, boolean...) are stored directly as values in the variable's own memory slot.
// Assigning one variable to another (var b = a) copies the VALUE, so the two variables are independent.
// Objects are stored separately in memory (heap); the variable only holds a REFERENCE (address) to that object.
// Assigning one object variable to another copies the REFERENCE, so both variables point to the SAME object.

// ---- Q3 ----
console.log("--- Q3 ---");
var a = "Hello";
var b = a;
b = "World";      // strings are primitive, so only b changes
console.log(a);   // Hello
console.log(b);   // World

// ---- Q4 ----
console.log("--- Q4 ---");
var original = 10;
var copy = original;  // value is copied
copy = copy + 5;      // modify the copy independently
console.log(original); // 10
console.log(copy);     // 15
// Storing a value means the variable holds the data itself, so every copy is independent.
// Storing a reference means the variable holds an address to the data, so copies share the same data.