// ===== Section 6: JSON =====

// ---- Practical 1 ----
console.log("--- P1 ---");
var person = { name: "Isha", age: 24, city: "Pune" };
var jsonStr = JSON.stringify(person);
console.log(jsonStr); // {"name":"Isha","age":24,"city":"Pune"}

// ---- Practical 2 ----
console.log("--- P2 ---");
var parsed = JSON.parse(jsonStr);
console.log(parsed.name); // Isha

// ---- Practical 3 ----
console.log("--- P3 ---");
var original = { name: "Dev", age: 30 };
var parsedCopy = JSON.parse(JSON.stringify(original));
parsedCopy.age = 31;
console.log(original);   // { name: 'Dev', age: 30 }
console.log(parsedCopy); // { name: 'Dev', age: 31 }

// ---- Practical 4 ----
console.log("--- P4 ---");
var manual = '{"name":"Tina","marks":88}';
var tina = JSON.parse(manual);
console.log(tina.marks); // 88

// ---- Code 5 ----
console.log("--- Q5 ---");
var student = { name: "Sneha", marks: 91 };
var str = JSON.stringify(student);
console.log(str); // {"name":"Sneha","marks":91}

// ---- Code 6 ----
console.log("--- Q6 ---");
var js = '{"name":"Ravi","age":23}';
var obj = JSON.parse(js);
console.log(obj.name); // Ravi

// ---- Theory 7 ----
// A JavaScript object is an in-memory data structure of the language; keys may be unquoted, values may be
// functions, undefined, etc. JSON is a plain-text data format: keys must be in double quotes and values can only be
// string, number, boolean, null, array or object.
// Functions can't be stored in JSON because JSON is only for data exchange between systems/languages;
// functions are code that is specific to JavaScript, so JSON.stringify skips them.