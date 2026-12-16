// # Section 9: Methods & the `this` Keyword

// Q1) Create an object with a method that prints a simple message.


const user = {
    name: "Yashvi",
    username : "yashu234",
    greet(){
        return "Hello "+this.name
    }
}


// Q2) Create an object with a method that uses `this` to access the object’s name.


const userr = {
    name: "Alex",
    greet() {
        console.log(`Hello, my name is ${this.name}.`);
    }
}
user.greet()


// Q3) Create a student object with a method `getDetails` that returns name and marks using `this`.


const student = {
    name: "Duan",
    marks: 89,
    getDetails(){
        return name+" has got "+marks+" marks."
    }
}


// Q4) Write a method that checks whether a student has passed (marks >= 40) using `this`.


const no = {
    name: "Danger",
    marks: 75,
  
    hasPassed() {
        return this.marks >= 40;
    }
}


// Q5) Create an object with two methods: one returns the full name and the other checks adult status using `this`.


const person = {
    firstName: "Matheesha",
    surname: "Pathirana",
    age: 24,
    fullName(){
        return this.firstName+this.surname
    },
    isAdult(){
        age>18 ? "Adult" : "Child"
    }
}
