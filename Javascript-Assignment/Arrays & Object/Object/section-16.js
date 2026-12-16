// # Section 16: Common Mistakes

// Q1) Show the wrong and correct way of accessing a property when the key is stored in a variable.


let student1 = {
    name: "Anand",
    age: 17,
    city: "Ahmedabad"
}
let key = "age"

console.log(student.key) // wrong

console.log(student[key]) // correct


// Q2) Create an object that has a property with a space in its key and access it correctly


let student2 = {
    name: "Anand",
    "full name": "Anand Kaushik",
    age: 17
}

console.log(student["full name"])


// Q3) Explain why we should not depend on the order of properties in an object. Give a short example.

// => JavaScript objects store data in key-value pairs. So we should not depend on property order when our program requires a specific sequence.


let student3 = {
    name: "Anand",
    age: 17,
    marks: 85
}

console.log(Object.keys(student))


// Q4) Write code that incorrectly uses `this` and then correct it.


let student4 = {
    name: "Anand",

    showName: function() {
        console.log(this.name)
    }
}
// console.log(this.name) // wrong
student.showName()


// Q5) Identify and fix three common mistakes in a given incorrect object-related code snippet (you can create the incorrect code yourself).


let student5 = {
    name: "Anand",
    age: 17,
    "full name": "Dhruv Patel", // "" for space in key
    showName: function() {
        console.log(this.name)
    }
}

let key2 = "age"

console.log(student[key2]) // use bracket notation for variable key

// showName: function() {
//     console.log(this.name)
// }
student.showName() // we should call function here not declaration
