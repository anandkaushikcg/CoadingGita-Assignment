// # Section 13: Objects vs Arrays

// Q1) Write one example where an object is the correct choice.

// => When we want to store structured entity like user profile, in which we want to store values in key-value pair form object is the right choice.


const user = {
    id: 1930,
    username: "jd_248",
    isActive: true,
    role: "admin"
}


// Q2) Write one example where an array is the correct choice.

// => When we want to store same type or related values array is a good choice.


const marks = [85, 98, 85, 80, 79]


// Q3) Create one object representing a single book and one array containing three books.


const book ={
    title: "Harry Potter",
    author: "J.K. Rowling",
    editions: 7
}

let books = ["Vajood", "Why not me?", "Atomic Habits"]


// Q4) Explain the main difference between an object and an array in one or two lines with examples.

// => Array stores values of same datatypes in an ordered list while object stores data in key-value pairs.

// Q5) Given a real-world situation (list of employees vs details of one employee), decide whether to use an object or an array and justify.


let employees = ["Ajay", "Manish", "Tejas", "Jitu", "Devang"];
const employee = {
    name: "Sahil",
    salary: 49000,
    age: 24,
    post: "Manager"
};


// => When we wanna save names or salaries of multiple employees we should use array while if we wanna save complete job profile of one particular employee we should use objects.