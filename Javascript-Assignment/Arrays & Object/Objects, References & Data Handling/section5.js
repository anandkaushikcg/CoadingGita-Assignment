// ===== Section 5: Copying Objects & Arrays =====

// ---- Practical 1 ----
console.log("--- P1 ---");
var s1 = { name: "Disha", marks: 80 };
var copy1 = Object.assign({}, s1);
copy1.marks = 95;
console.log(s1);    // { name: 'Disha', marks: 80 }
console.log(copy1); // { name: 'Disha', marks: 95 }

// ---- Practical 2 ----
console.log("--- P2 ---");
var person = { name: "Kiran", age: 25 };
var personCopy = { ...person };
personCopy.name = "Karan";
console.log(person);     // { name: 'Kiran', age: 25 }
console.log(personCopy); // { name: 'Karan', age: 25 }

// ---- Practical 3 ----
console.log("--- P3 ---");
var arr1 = [10, 20, 30];
var arrCopy = arr1.slice();
arrCopy.push(40);
console.log(arr1);    // [ 10, 20, 30 ]
console.log(arrCopy); // [ 10, 20, 30, 40 ]

// ---- Practical 4 ----
console.log("--- P4 ---");
var nums = [1, 2, 3];
var numsCopy = [...nums];
numsCopy[0] = 99;
console.log(nums);     // [ 1, 2, 3 ]
console.log(numsCopy); // [ 99, 2, 3 ]

// ---- Code 5 ----
console.log("--- Q5 ---");
var obj1 = { x: 10 };
var obj2 = Object.assign({}, obj1);
obj2.x = 20;
console.log(obj1.x); // 10
console.log(obj2.x); // 20

// ---- Code 6 ----
console.log("--- Q6 ---");
var a = [1, 2, 3];
var b = [...a];
b.push(4);
console.log(a); // [ 1, 2, 3 ]
console.log(b); // [ 1, 2, 3, 4 ]

// ---- Theory 7 ----
// Assignment (=) copies only the reference, so both variables point to the SAME object and changes show in both.
// Object.assign({}, obj) and the spread operator {...obj} create a NEW object and copy the property values into it,
// so the copy is independent at the top level. (They are shallow: nested objects are still shared.)