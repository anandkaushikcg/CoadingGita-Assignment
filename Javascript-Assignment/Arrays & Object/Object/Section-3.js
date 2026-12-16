// # Section 3: Creating Objects

// Q1) Create a student object using object literal syntax.


const student = {
    name : "Joy",
    rollNo : 24,
    isFail : false
}


// Q2) Create an empty object using new Object() and add three properties to it.


const sport = new Object()
sport.name = "Rugby"
sport.type = "Team sport"
sport.players = 11


// Q3) Create a constructor function named Car that accepts brand and model, then create two car objects using it.


function car(brand,model){
    this.brand = brand
    this.model = model
}

const car1 = new car("Rolls Royce", "Phantom 2027")
const car2 = new car("Pagani", "Zonda")


// Q4) Create the same employee data once using object literal and once using a constructor function.


const employee = {
    name : "Harsh",
    salary : 20000
}

function employeeFunc(name, salary){
    this.name = name
    this.salary = salary
}
const employee1 = new employeeFunc("Gopi", 30000)


// Q5) Create three student objects using a constructor function and store them in an array.


function student(name, rollNo, isPresent){
    this.name = name
    this.rollNo = rollNo
    this.isPresent = isPresent
}

const s1 = new student("Fenil", 13, false)
const s2 = new student("Dax", 42, true)
const s3 = new student("Sahil", 32, false)
let students = [s1, s2, s3]
console.log(students)
