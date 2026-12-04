//Slice and combining

let arr = [1, 2, 3, 4, 5];
// slice(start, end) — returns new array, 
// does NOT mutate actual -> ( start, end-1) = index = 0
// Don't give the end, it will automatically 
// take from start to end.

// console.log(arr.slice(1, 3));
console.log(arr);
// displays array values from index 1 to 2(end-1)

// console.log(arr.slice(2));
// displays array values from index 2 till end since there is no end point mentioned

// console.log(arr.slice(-2));
// console.log(arr.slice(-3));
// same as above for negative index also but the flow is always from left to right



// console.log(arr.slice(0));
// displays everything since starting index is zero
// console.log(arr.slice(-5));
// same as above for negative index

console.log(arr.slice(-3,-5));
// doesn't work since flow is form left to right
