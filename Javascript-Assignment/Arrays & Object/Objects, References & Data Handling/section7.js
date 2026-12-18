// ===== Section 7: Shallow Copy vs Deep Copy =====

// ---- Practical 1 ----
console.log("--- P1 ---");
var p1 = { name: "Priya", address: { city: "Surat" } };
var shallow1 = Object.assign({}, p1);
shallow1.address.city = "Vadodara";
console.log(p1); // { name: 'Priya', address: { city: 'Vadodara' } } -> original changed

// ---- Practical 2 ----
console.log("--- P2 ---");
var p2 = { name: "Priya", address: { city: "Surat" } };
var deep2 = JSON.parse(JSON.stringify(p2));
deep2.address.city = "Vadodara";
console.log(p2); // { name: 'Priya', address: { city: 'Surat' } } -> unchanged

// ---- Practical 3 ----
console.log("--- P3 ---");
var p3 = { name: "Amit", hobbies: ["Cricket", "Chess"] };
var shallow3 = Object.assign({}, p3);
shallow3.hobbies.push("Music");
console.log(p3.hobbies); // [ 'Cricket', 'Chess', 'Music' ] -> original changed

// ---- Practical 4 ----
console.log("--- P4 ---");
var p4 = { name: "Neel", address: { city: "Surat" } };
var shallowCopy = Object.assign({}, p4);
var deepCopy = JSON.parse(JSON.stringify(p4));
shallowCopy.address.city = "Rajkot";  // affects original
deepCopy.address.city = "Pune";       // does not affect original
console.log(p4);          // { name: 'Neel', address: { city: 'Rajkot' } }
console.log(shallowCopy); // { name: 'Neel', address: { city: 'Rajkot' } }
console.log(deepCopy);    // { name: 'Neel', address: { city: 'Pune' } }
// Only the shallow copy's change reached the original; the deep copy's change did not.

// ---- Code 5 ----
console.log("--- Q5 ---");
var original = { name: "Priya", address: { city: "Surat" } };
var shallow = Object.assign({}, original);
shallow.address.city = "Ahmedabad";
console.log(original.address.city); // Ahmedabad

// ---- Code 6 ----
console.log("--- Q6 ---");
var original6 = { name: "Priya", address: { city: "Surat" } };
var deep = JSON.parse(JSON.stringify(original6));
deep.address.city = "Rajkot";
console.log(original6.address.city); // Surat

// ---- Theory 7 ----
// Shallow copy: copies only the top-level properties; nested objects/arrays are still shared by reference.
// Deep copy: copies everything, including nested objects/arrays, so the copy is completely independent.
// Prefer a deep copy when the data has nested objects/arrays and you want to modify the copy without
// affecting the original (e.g. cloning state, form data, or API responses before editing).