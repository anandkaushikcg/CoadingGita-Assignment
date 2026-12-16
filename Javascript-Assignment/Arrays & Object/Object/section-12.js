// # Section 12: Array of Objects

// Q1) Create an array of three student objects and print the name of the first student.


let studentsss = [
    {name:"Sam", age:27},
    {name:"Abdul",age:24},
    {name:"Ben",age:25}
]
console.log(studentsss[0].name)


// Q2) Loop through an array of student objects and print name and marks of each.


let studentss = [
    {name:"Sam", marks:87},
    {name:"Abdul",marks:94},
    {name:"Ben",marks:75}
]
for (let student of studentss){
    console.log(student.name,"got",student.marks)
}


// Q3) Create an array of product objects and print the names of all products.


const products = [
    {name:"Mobile",price:39000},
    {name:"TV",price:50000},
    {name:"Gun",price:600000}
]
for (let product of products){
    console.log(product.name)
}


// Q4) From an array of student objects, find and print the student with the highest marks.


let student = [
    {name:"Sam", marks:87},
    {name:"Abdul",marks:94},
    {name:"Ben",marks:75}
]
let highMarks = 0
let topper = ""
for (let student of student){
    if (student.marks>highMarks){
        highMarks=student.marks
        topper=student.name
    }
}
console.log(topper,"is topper.")


// Q5) Create an array of five student objects and calculate the average marks of all students.


let students = [
    {name:"Sam", marks:87},
    {name:"Abdul",marks:94},
    {name:"Ben",marks:75},
    {name:"Ron",marks:92},
    {name:"Rani",marks:93}
]
let total = 0
for (let student of students){
    total += student.marks
}
let avg = total/students.length
console.log("Average marks:",avg.toFixed(2))
