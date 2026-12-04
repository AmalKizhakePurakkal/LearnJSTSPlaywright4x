const input = require('fs').readFileSync(0, 'utf8').trim().split(/\s+/).map(Number);
const n = input[0]; // takes 0th element as array size
const arr = input.slice(1); // makes separate array from 1st element onwards
if (n <= 0 || arr.length !== n || arr.some(value => !Number.isInteger(value))) {
    console.log("Invalid Input");
} else {
    let min = arr[0]; // assigns 0th element of the sliced array
    for (let i = 1; i < n; i++) {
        if (arr[i] < min) {
            min = arr[i];
        }
    }
    console.log(min);
}
