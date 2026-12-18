// ===== Section 6: Common Mistakes =====

// ---- Q1 ----
console.log("--- Q1 ---");
var obj1 = { score: 50 };
var obj2 = obj1;
obj2.score = 80;
console.log(obj1.score); // 80
// Mistake: assuming "var obj2 = obj1" makes a separate copy. It only copies the reference,
// so obj1 and obj2 are the same object and obj1.score becomes 80, not 50.

// ---- Q2 ----
// (The notes weren't included in the file, so these are the four standard mistakes.)
// 1. Assuming assignment copies the object: developers think "var b = a" creates a new object;
//    actually only the reference is copied and both point to the same object.
// 2. Assuming a "copy" can be changed safely: developers think changing b leaves a alone;
//    actually changing b's properties also changes a.
// 3. Assuming arrays are copied on assignment: developers think "var b = a" duplicates the elements;
//    actually b is just another name for the same array (push/index changes show in both).
// 4. Assuming functions get their own copy of an object: developers think changes inside a function
//    stay local; actually the function receives the reference, so the original object is modified.

// ---- Q3 ----
console.log("--- Q3 ---");
var list1 = [1, 2, 3];
var list2 = list1;     // common mistake: only a reference copy
list2.push(4);
console.log(list1);    // [ 1, 2, 3, 4 ]  -> original changed unexpectedly

var list3 = [1, 2, 3];
var independent = [];
for (var i = 0; i < list3.length; i++) {
  independent.push(list3[i]); // manually copy each element
}
independent.push(99);
console.log(list3);       // [ 1, 2, 3 ]      -> untouched
console.log(independent); // [ 1, 2, 3, 99 ]  -> separate array

// ---- Q4 ----
console.log("--- Q4 ---");
function changeMarks(student) {
  student.marks = 100;
}
var stud = { name: "Neha", marks: 70 };
changeMarks(stud);
console.log(stud); // { name: 'Neha', marks: 100 }
// The function receives a copy of the REFERENCE, which still points to the same object in memory.
// Changing a property through it modifies that shared object, so no return is needed.