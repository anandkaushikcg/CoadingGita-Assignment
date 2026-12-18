// ===== Section 5: How to Make an Independent Copy =====

// ---- Q1 ----
console.log("--- Q1 ---");
var s1 = { name: "Harsh", marks: 88 };
var s2 = {};
s2.name = s1.name;
s2.marks = s1.marks;
s2.marks = 95;
console.log(s1.marks); // 88
console.log(s2.marks); // 95
// s2 is a brand new object and its properties hold copied primitive values, so s1 is unaffected.

// ---- Q2 ----
// Reference copy (var b = a): copies the address, so both variables share ONE object.
// Manual independent copy: creates a NEW object and copies each property value into it.
// The manual method keeps them separate because the two variables point to two different objects in memory.

// ---- Q3 ----
console.log("--- Q3 ---");
var original = { name: "Riya", marks: 92 };

// Reference copy
var refCopy = original;
refCopy.marks = 50;
console.log(original.marks); // 50  -> original changed

// Reset, then manual independent copy
original.marks = 92;
var manualCopy = {};
manualCopy.name = original.name;
manualCopy.marks = original.marks;
manualCopy.marks = 60;
console.log(original.marks);   // 92 -> original untouched
console.log(manualCopy.marks); // 60

// ---- Q4 ----
console.log("--- Q4 ---");
function copyObject(obj) {
  var newObj = {};
  for (var key in obj) {
    newObj[key] = obj[key];
  }
  return newObj;
}
var studentA = { name: "Meera", marks: 80 };
var studentB = copyObject(studentA);
studentB.marks = 99;
console.log(studentA); // { name: 'Meera', marks: 80 }  -> not modified
console.log(studentB); // { name: 'Meera', marks: 99 }