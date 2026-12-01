let fruits = [];
console.log(typeof fruits);

const browsers = ["chrome", "firefox", "webkit"];

console.log(browsers.at(0));        //only "at()" supports negative index
console.log(browsers[0]);           //chrome
console.log(browsers[-1]);          //since there is no "at" it will go undefined
console.log(browsers.at(-1));       //webkit

/*
normal
0       1        2
chrome  firefox  webkit

during negative
-3       -2        -1
chrome  firefox  webkit
*/