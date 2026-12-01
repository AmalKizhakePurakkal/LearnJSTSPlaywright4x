let scores = [45, 82, 91, 60, 73];

//map - transform the array into a new array of the same size
let grades = scores.map(i => i > 70 ? "Pass" : "Fail");
console.log(grades);


// Filter
let passing = scores.filter(s => s >= 70);
console.log(passing);