// What Is an Object?
// Create an object named book with three properties: title, author, and pages.
const book ={
    Title:"my life my rule",
    Author:"Yamraj",
    Pages:99
}
console.log(book);

// Create an object that stores a string, a number, and a boolean value.
const properties={
    first:"string value",
    second:2,
    isThird:true
}
console.log(properties);

// Create an object named person that contains a string, a number, a boolean, an array, and a nested object.
const person = {
    name: "John",                    // String
    age: 25,                         // Number
    isStudent: true,                 // Boolean
    hobbies: ["reading", "coding"],  // Array
    address: {                       // Nested object
        city: "Delhi",
        pincode: 110001
    },
   
};

console.log(person.name);        
console.log(person.hobbies[0]); 
console.log(person.address.city);
    
// Create an object that includes all six types of values: string, number, boolean, array, nested object, and a method.
const person = {
    name: "John",                    // String
    age: 25,                         // Number
    isStudent: true,                 // Boolean
    hobbies: ["reading", "coding"],  // Array
    address: {                       // Nested object
        city: "Delhi",
        pincode: 110001
    },
    greet: function() {              // Method (function)
        return "Hello, " + this.name;
    }
};

console.log(person.name);        // John
console.log(person.hobbies[0]);  // reading
console.log(person.address.city);// Delhi
console.log(person.greet());     // Hello, John
// Write an object named student that has a method returning a greeting message using the student’s name.
const person = {
    name: "John",                    // String
   
    greet: function() {              // Method (function)
        return "Hello, " + this.name;
    }
};


console.log(person.greet());     // Hello, John