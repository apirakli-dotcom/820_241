let number1 = 10;
let number2 = 20;

let result = !(number1 <  5 || number2 > 30);
//console.log(result);

//loop
let counter = 0;
while (counter <= 9) {
    //console.log("hi teerak jubjub nong nette rinrada kon narak kong ton");
    counter++;
}

for (let i = 0; i < 10; i++) {
    //console.log("hello");
}

let age = [10, 20, 30, 40, 50];{
   // console.log(age[0]);
    //console.log(age[2]);
}

age[0] = 15;
//console.log(age[0]);

age.push(60);
//console.log(age);

age.pop();
//console.log(age);

let age2 = [30, 10, 20, 40, 50];
age2.sort();
//console.log(age2);

let name_list = ["John", "Jane", "Jack", "Jill"];
//console.log(name_list);

name_list.push("Jerry");
//console.log(name_list);

name_list.pop();
//console.log(name_list);

//console.log(name_list.length);
//console.log(name_list[0]);

//object
let student1 = [{
    name: "tony",
    age: 20,
    grade: "A"
},

{
    name: "Jane",
    age: 22,
    grade: "B"
},

{
    name: "Ton",
    age: 21,
    grade: "C"
}];

for (let i = 0; i < student1.length; i++) {
    //console.log(student1[i].name);
    //console.log(student1[i].age);
    //console.log(student1[i].grade);
}

student1.push({
    name: "Jack",
    age: 21,
    grade: "C"
});


let score = 50;
let grade = '';

function calculateGrade(score) {

if (score >= 90) {
    grade = 'A';
} else if (score >= 80) {
    grade = 'B';
} else if (score >= 70) {
    grade = 'C';
} else if (score >= 60) {
    grade = 'D';
} else {
    grade = 'F';
}

return grade;
}

let grade1 = calculateGrade(score);
//console.log(`The grade for score ${score} is ${grade1}`);

let score2 = [10, 20, 30, 40, 50];

for (let i = 0; i < score2.length; i++) {
    //console.log(`The grade for score ${score2[i]} is ${calculateGrade(score2[i])}`);
}

score2.forEach((s) => {
    console.log('Score',s)
});

score2 = score2.map((s) => {
    return s * 2;
});

console.log('Double Score', score2);