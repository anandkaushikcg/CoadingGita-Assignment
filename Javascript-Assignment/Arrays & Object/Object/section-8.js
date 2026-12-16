// # Section 8: Objects Can Store Anything

// Q1) Create an object that contains an array as one of its properties.

const child = {
    name: "John",
    marks: [94, 59, 95, 58]
}


// Q2) Create an object that contains another object inside it.


const person = {
    name: "Ronaldo",
    address: {
        city: "Paris",
        PIN: 395503
    }
}


// Q3) Create a product object that has an array of colors and a nested manufacturer object.


const product = {
    name: "Mobile",
    colors: ["Cobalt Black", "Midnight Blue"],
    manufacturer: {
        company: "Samsung",
        country: "Taiwan"
    }
}


// Q4) Add a method to an object that returns information using other properties of the same object.


const canditate = {
    name: "Nitish",
    rollNo: 23,
    info(){
        return "Roll number "+this.rollNo+" is assigned to "+this.name
    }
}


// Q5) Create one object that contains a string, number, array, nested object, and a method. Call the method and print selected values.


const student = {
    name: "Starc",
    rollNo: 24,
    marks: [85, 94, 85, 48],
    address: {
        city: "Capetown",
        country: "South Africa"
    },
    info(){
        return this.name+" comes from "+this.address.city+" has roll number."
    }
}
console.log(student.info())
console.log(student.address.country)
console.log(student.marks)
