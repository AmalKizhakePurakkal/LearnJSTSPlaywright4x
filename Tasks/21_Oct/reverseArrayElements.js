const input = require('fs').readFileSync(0, 'utf8').trim().split(/\s+/).map(Number);
const n = input[0];
const arr = input.slice(1);
if (n <= 0 || arr.length !== n || arr.some(value => !Number.isInteger(value))) {
    console.log("Invalid Input");
} else {
    for (let i = n - 1; i >= 0; i--) {
        process.stdout.write(arr[i] + " ");
    }
}
