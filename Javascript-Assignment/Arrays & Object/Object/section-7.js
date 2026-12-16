// # Section 7: Deleting Properties

// Q1) Delete one property from a student object and print the object.

const student = {
    name : "Bravo",
    age : 42,
    gender : "Male"
}
delete student.gender;
console.log(student)


// Q2) Try deleting a property that does not exist and observe the result.


const ball = {
    brand : "SG",
    color : "Red"
}
delete ball.weight;
console.log(ball)


// Q3) Create an object with four properties, delete two of them, and print the final object.


const person = {
    name : "Deepak",
    age : 32,
    gender : "Male",
    country : "India"
}
delete person.gender
delete person.age
console.log(person)


// Q4) Write code that deletes a property only if it exists in the object.


const course = {
    name : "B.Tech",
    duration : "4 years",
    college : "SSIU",
}
if ("college" in course){
    delete course.college
}
console.log(course)


// Q5) Create an object, delete a property, and then try to access the deleted property. Explain what happens.


const car = {
    brand : "Honda",
    car : "City",
    fuel : "Petrol"
}
delete car.fuel;
console.log(car.fuel)


// => It gives `undefined` as that property is not available.

