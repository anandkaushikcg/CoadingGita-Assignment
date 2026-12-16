// # Section 15: Complete Example

// Q1) Create a student object with a `scores` array and a method that returns the total of all scores.

const student1 = {
    name: "Prince",
    age: 24,
    scores: [95, 86, 96],
    total(){
        return this.scores[0]+this.scores[1]+this.scores[2]
    }
}


// Q2) Modify the `getAverage` method so that it works for any number of scores.


let student2 = {
    name: "Anand",
    scores: [85, 90, 78, 92],
    getAverage: function() {
        let sum = 0
        for (let i = 0; i < this.scores.length; i++) {
            sum += this.scores[i]
        }
        return sum / this.scores.length
    }
}

console.log(student2.getAverage())


// Q3) Create an object with a method that returns both total and average of marks.


let student3 = {
    name: "Anand",
    scores: [85, 90, 78, 92],
    getResult: function() {
        let sum = 0
        for (let i = 0; i < this.scores.length; i++) {
            sum += this.scores[i]
        }
        let avg = sum / this.scores.length
        return this.name+" got total "+sum+" making average "+avg
    }
}

console.log(student3.getResult())


// Q4) Write a method that returns the highest score from the scores array using `this`.


let student4 = {
    name: "Anand",
    scores: [85, 90, 78, 92, 88],
    getHighest: function() {
        let highest = this.scores[0]
        for (let i = 1; i < this.scores.length; i++) {
            if (this.scores[i] > highest) {
                highest = this.scores[i]
            }
        }
        return highest
    }
}

console.log(student4.getHighest())


// Q5) Create a student object with name, scores array, and two methods: one for average and one for grade (A/B/C based on average).


let student5 = {
    name: "Anand",
    scores: [95, 100, 100, 89],
    getAvg(){
        let total = 0;
        for (let i=0; i<this.scores.length; i++){
            total+=this.scores[i]
        }
        let avg = total/this.scores.length
        return avg
    },
    grade(){
        let average = this.getAvg()
        if (average>80){
            return "A"
        }else if(average>60){
            return "B"
        }else{
            return "C"
        }
    }
}
console.log(student5.getAvg())
console.log(student5.grade())
