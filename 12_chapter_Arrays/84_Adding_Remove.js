let arr = [1,2,3];
console.log(arr);

//Add to END
arr.push(4);
console.log(arr);

//Remove from END
arr.pop();
console.log(arr);

//Add multiple values to END
arr.push(5,6);
console.log(arr);



//Add to BEGINNING
arr.unshift(0);
console.log(arr);

//Remove from BEGINNING
arr.shift();
console.log(arr);

// [ 1, 2, 3, 5, 6 ]
//Remove specific element
arr.splice(2,1);    //2 - index number, 1- how many elements needed to be deleted
console.log(arr);

//arr.splice(index value, how many to be deleted, value to be inserted);
//Same as above but 0 means it's not deleted. So value 99 is replaced at index value 2
arr.splice(2, 0, 99);
//arr.splice(2, 1, 99);
//arr.splice(2, 2, 99);
console.log(arr);


//[ 1, 2, 99, 5, 6 ]
arr.splice(1, 2, 10, 20);
console.log(arr);
