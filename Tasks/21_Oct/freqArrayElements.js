const input = require('fs').readFileSync(0, 'utf8').trim().split(/\s+/).map(Number);
const n = input[0];
const arr = input.slice(1);
if (n <= 0 || arr.length !== n || arr.some(value => !Number.isInteger(value))) {
    console.log("Invalid Input");
} else {
    for (let i = 0; i < n; i++) {
        let count = 0;
        let alreadyCounted = false;
        for (let j = 0; j < i; j++) {
            if (arr[i] === arr[j]) {
                alreadyCounted = true;
                break;
            }
        }
        if (!alreadyCounted) {
            for (let j = 0; j < n; j++) {
                if (arr[i] === arr[j]) {
                    count++;
                }
            }
            console.log(`${arr[i]} appears ${count} times`);
        }
    }
}
