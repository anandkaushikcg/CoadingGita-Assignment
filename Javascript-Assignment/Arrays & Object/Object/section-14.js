// # Section 14: Checking Properties & Getting Keys / Values

// Q1) Check whether a property named `"age"` exists in an object using the `in` operator.


let person2 = {
    name: "Aanad",
    age: 17
}
console.log("age" in person2)


// Q2) Use `Object.keys()` to print all keys of an object.


let person3 = {
    name: "Anand",
    age: 17,
    city: "Ahmedabad"
}

console.log(Object.keys(person3))


// Q3) Use `Object.values()` and `Object.entries()` on the same object and print both results.


let person = {
    name: "Anand",
    age: 17,
    city: "Ahmedabad"
}

console.log(Object.values(person))
console.log(Object.entries(person))


// Q4) Write code that prints the value of a property only if it exists, otherwise prints “Not found”.


let person1 = {
    name: "Anand",
    city: "Ahmedabad"
}

if ("age" in person1) {
    console.log(person1.age)
}
else {
    console.log("Not found")
}


// Q5) Create an object and write a program that prints the number of properties it has using `Object.keys()`.


let persons = {
    name: "Anand",
    age: 18,
    city: "surat",
    laptop: "Samsung"
}
console.log(Object.keys(persons).length)
