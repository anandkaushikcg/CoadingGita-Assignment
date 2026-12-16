// # Section 4: Accessing Object Properties

// Q1) Access and print the name and age of a student object using dot notation.


const students =  {
    name : "Ajay",
    age : 13,
    rollNo : 24
}
console.log(students.name)
console.log(students.age)


// Q2) Access a property that has a space in its key using bracket notation.


const student = {
    name : "Piyush",
    "roll number" : 24
}
console.log(student["roll number"])


// Q3) Store a property name in a variable and access its value using that variable.


let key = "name"
const person = {
    name : "Om",
    age : 28
}
console.log(person[key])


// Q4) Create an object with five properties and print all values using both dot and bracket notation.


const car = {
    brand : "Land Rover",
    name : "Range Rover",
    color : "White",
    fuel : "Petrol",
    price : 20000000
}
console.log(car.brand, car["brand"])
console.log(car.name, car["name"])
console.log(car.color, car["color"])
console.log(car.fuel, car["fuel"])
console.log(car.price, car["price"])


// Q5) Write code that correctly accesses a property when the key is stored in a variable (show both correct and incorrect ways).


let keys = "type"
const sport = {
    name : "Chess",
    type : "Solo",
}
// console.log(sport.key) // => Incorrect
console.log(sport[keys])

