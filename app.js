// Qs1. Square and sum the array elements using the arrow function and then find the
// average of the array.

// let arr = [1, 2, 3, 5, 4, 9];

// function avgOfsqOfSum(arr) {
//   let sqOfSum = arr.reduce((sun, el) => {
//     return sun + el * el;
//   });
//   return sqOfSum / arr.length;
// }

// Qs2. Create a new array using the map function whose each element is equal to the
// original element plus 5.

// let arr = [3, 4, 5, 6, 7, 5, 56, 9];

// let newArr = arr.map((el) => {
//   return el + 5;
// });

// Qs3. Create a new array whose elements are in uppercase of words present in the
// original array.

// let arr = ["a", "b", "f", "e"];

// let newArr = arr.map((el) => {
//   return el.toUpperCase();
// });

// Qs4. Write a function called doubleAndReturnArgs which accepts an array and a
// variable number of arguments. The function should return a new array with the original
// array values and all of the additional arguments doubled.

// let doubleAndReturnArgs = (arr, ...arg) => {
//   [...arr, ...arg.map((el) => el * 2)];
// };
// doubleAndReturnArgs([1, 2, 3], 4, 4);

// Qs5. Write a function called mergeObjects that accepts two objects and returns a new
// object which contains all the keys and values of the first object and second object.
// const mergeObjects = (obj1, obj2) => ({ ...obj1, ...obj2 });
// console.log(mergeObjects({ a: 1, b: 2 }, { c: 3, d: 4 }));
