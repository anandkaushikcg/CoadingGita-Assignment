// ===== Section 4: Arrays Work the Same Way =====

// ---- Q1 ----
console.log("--- Q1 ---");
var arr1 = [10, 20, 30];
var arr2 = arr1;
arr2.push(40);
arr1[0] = 100;
console.log(arr1); // [ 100, 20, 30, 40 ]
console.log(arr2); // [ 100, 20, 30, 40 ]

// ---- Q2 ----
// Arrays are objects in JavaScript, so they are reference types.
// "var b = a" copies only the reference (address) of the array, NOT its elements.
// So a and b point to the same array and changes through either are seen by both.

// ---- Q3 ----
console.log("--- Q3 ---");
var numbers = [5, 10, 15];
var second = numbers;
second[0] = 50;
second.push(20);
console.log(numbers); // [ 50, 10, 15, 20 ]

// ---- Q4 ----
console.log("--- Q4 ---");
var fruits = ["apple", "banana"];
var p = fruits;
var q = fruits;
p[0] = "mango";      // index change
q.push("orange");    // adding an element
console.log(fruits); // [ 'mango', 'banana', 'orange' ]  -> all changes present