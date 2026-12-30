// Qs1. Write an arrow function named arrayAverage that accepts an array of numbers
// and returns the average of those numbers.

// let arr = [2, 4, 6, 7, 9];

// let arrayAverage = (arr) => {
//   let sum = 0;
//   for (let i = 0; i < arr.length; i++) {
//     sum += arr[i];
//   }
//   return sum / arr.length;
// };

// Qs2. Write an arrow function named isEven() that takes a single number as argument
// and returns if it is even or not.

// let isEven = (n) => {
//   if (n % 2 == 0) {
//     console.log("even");
//   } else {
//     console.log("not");
//   }
// };

// console.log(isEven(9));

// Qs3. What is the output of the following code

// const object = {
//   message: "Hello, World!",
//   logMessage() {
//     console.log(this.message);
//   },
// };
// setTimeout(object.logMessage, 1000);

// Qs4. What is the output of the following code :
// let length = 4;
// function callback() {
//   console.log(this.length);
// }
// const object = {
//   length: 5,
//   method(callback) {
//     callback();
//   },
// };
// object.method(callback, 1, 2);
