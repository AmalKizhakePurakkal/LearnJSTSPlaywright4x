let nums = [10,1,21,2];
nums.sort((a,b) => a-b);
console.log(nums);

// Ascending order (a-b)
// On a-b, 3 options are there the values are negative, zero or positive
// if negative - don't swap  a and b
// if zero  - don't swap  a and b
// if positive - swap a and b
// until all a-b equals negative

nums.sort((a,b) => b-a);
console.log(nums);

// Descending order (b-a)
// On b-a, 3 options are there the values are negative, zero or positive
// if negative - swap  a and b
// if zero  - don't swap  a and b
// if positive - don't swap a and b
// until all b-a equals positive


let fruits = ['apple', 'cherry', 'banana'];
fruits.sort((a,b) => a.localeCompare(b))
console.log(fruits)
