// # Section 10: Looping Through an Object

// Q1) Use a `for...in` loop to print all keys of an object.


const movie = {
    name: "3 Idiots",
    director: "Raj Kumar",
    actor: "Amir Khan"
}
for (const key in movie){
    console.log(key)
}


// Q2)  Use a `for...in` loop to print all values of an object.


const student = {
    name: "Akash",
    rollNo: 24,
    marks: 85,
    isPresent: true
}
for (const values in student){
    console.log(student[values])
}


// Q3) Write a `for...in` loop that prints both key and value in the format `key: value`.


const cars = {
    brand: "Suzuki",
    car: "Swift",
    fuel: "Diesel",
    price: 700000
}
for (const key in cars){
    console.log(key,":",cars[key])
}


// Q4) Count the total number of properties in an object using a `for...in` loop.


const car = {
    brand : "Toyota",
    name : "LC300",
    fuelType : "Diesel",
    color : "Black",
    engine : "2.4L Turbo",
}
count=0
for (const key in car){
    count++
}
console.log(count)


// Q5) Write a loop that prints only those properties whose values are numbers.


const students = {
    name: "Akash",
    rollNo: 24,
    marks: 85,
    isPresent: true
}
for (const key in students){
    if (typeof students[key]=="number" && !Number.isNaN(students[key])){
        console.log(key)
    }
}
