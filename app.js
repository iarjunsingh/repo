// Qs1. Write a JavaScript function that returns array elements larger than a number

// function largerArray(arr, n) {
//   let newArr = [];
//   for (let i = 0; i < arr.length; i++) {
//     if (arr[i] > n) {
//       newArr.push(arr[i]);
//     }
//   }
//   return newArr;
// }

// Qs2. Write a JavaScript function to extract unique characters from a string.
// Example: str = “abcdabcdefgggh”
// ans = “abcdefgh

// let str = "abcdabcdefgggh";

// function unque(str) {
//   let ans = "";
//   for (let i = 0; i < str.length; i++) {
//     let char = str[i];
//     if (ans.indexOf(char) == -1) {
//       ans += str[i];
//     }
//   }
//   return ans;
// }

// console.log(unque(str) == "abcdefgh");

// Qs3. Write a JavaScript function that accepts a list of country names as input and
// returns the longest country name as output.
// Example : country = ["Australia", "Germany", "United States of America"]
// output : "United States of America"

// const country = ["Australia", "Germany", "United States of America"];

// function longestName(country) {
//   let longest_name = country[0];
//   for (let i = 0; i < country.length; i++) {
//     if (country[i].length > longest_name.length) {
//       longest_name = country[i];
//     }
//   }
//   return longest_name;
// }

// Qs4. Write a JavaScript function to count the number of vowels in a String argument

// let str = "zaqwsxcdiiiie";

// function numberOfVowels(str) {
//   let count = 0;
//   let vowels = "aeiou";
//   for (let i = 0; i < str.length; i++) {
//     for (let j = 0; j < vowels.length; j++) {
//       if (vowels[j] == str[i]) {
//         count++;
//       }
//     }
//   }
//   return count;
// }

// Qs5. Write a JavaScript function to generate a random number within a range (start,
// end)

// function randomNum(start, end) {
//   let diff = end - start;
//   let num = Math.floor(Math.random() * diff) + start + 1;
//   return num;
// }
