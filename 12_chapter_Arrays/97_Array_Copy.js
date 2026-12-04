let original = [1, 2, 3];
let copy1 = [...original];
//console.log(original);
//console.log(copy1);

let copy2 = original.slice();
copy2.push(92);
copy1.push(93);
console.log(original);
console.log(copy1);
console.log(copy2);
// Using spread or slice will create a seperate array and not changing the original array


// Deep Copy
// Using the assigning method will alter or mutate the original array also
let deep_copy_array = original;
deep_copy_array.push(91);

console.log(original);
console.log(deep_copy_array);
