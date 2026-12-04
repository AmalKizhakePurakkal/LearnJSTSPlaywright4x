const input = require('fs').readFileSync(0, 'utf8').trim().split(/\s+/).map(Number);
const n = input[0];
const arr = input.slice(1);
if (n <= 0 || arr.length !== n || arr.some(value => !Number.isInteger(value))) {
    console.log("Invalid Input");
} else {
    const frequency = new Map();

    // Count the frequency of each element
    for (let i = 0; i < n; i++) {
        if (frequency.has(arr[i])) {
            frequency.set(arr[i], frequency.get(arr[i]) + 1);
        } else {
            frequency.set(arr[i], 1);
        }
    }

    // Print duplicate elements in reverse order
    let found = false;
    for (const [element, count] of [...frequency].reverse()) {
        if (count > 1) {
            console.log(element);
            found = true;
        }
    }
    if (!found) {
        console.log("No duplicates found");
    }
}



/*

To display output in same line in reverse order

const input = require('fs').readFileSync(0, 'utf8').trim().split(/\s+/).map(Number);
const n = input[0];
const arr = input.slice(1);
if (n <= 0 || arr.length !== n || arr.some(value => !Number.isInteger(value))) {
    console.log("Invalid Input");
} else {
    const frequency = new Map();

    // Count the frequency of each element
    for (let i = 0; i < n; i++) {
        if (frequency.has(arr[i])) {
            frequency.set(arr[i], frequency.get(arr[i]) + 1);
        } else {
            frequency.set(arr[i], 1);
        }
    }

    // Collect duplicate elements
    const duplicates = [];
    for (const [element, count] of frequency) {
        if (count > 1) {
            duplicates.unshift(element); // push - to add value in the end. unshift - to add value in the beginning
        }
    }

    // Print duplicates in a single line
    if (duplicates.length > 0) {
        console.log(duplicates.join(' '));
    } else {
        console.log("No duplicates found");
    }
}
    
*/
