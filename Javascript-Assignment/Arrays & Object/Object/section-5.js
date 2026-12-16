// # Section 5: Adding New Properties

// Q1) Create an object with two properties and then add a third property to it.


const game = {
    name : "Free Fire",
    developer : "Garena"
}
game.type = "Battle ground"
console.log(game)


// Q2) Add a property whose key contains a space to an existing object.


const student = {
    name : "Ishan",
    age : 25
}
student["roll number"] = 25
console.log(student)


// Q3) Start with an empty object and add four properties one by one.


const product = {}
product.name = "Laptop"
product.brand = "ASUS"
product.processor = "i9"
product.RAM = "32GB"
console.log(product)


// Q4) Create a student object and add both a normal property and a property with a space in the key.


const student = {}
student.name = "Utsav"
student["roll no"] = 14
console.log(student)


// Q5) Add multiple properties to an object using both dot notation and bracket notation in the same program.


const watch = {}
watch.strap = "Leather"
watch["dial"] = "Square"
console.log(watch)
