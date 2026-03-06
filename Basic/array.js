// process.stdin.setEncoding('utf8');

//     process.stdin.on('data', function (input) {
//        console.log(input);
//     });




// process.stdin.setEncoding('utf8');
// process.stdin.on('data', function(input) {
//     const nums = input.trim().split('\n');
//     let x = parseInt(nums[0]);
//     let y = parseInt(nums[1]);
//     console.log(x+y);
//     console.log(x-y);
//     // Complete the code
// });



// let numbers = [10, 20, 30, 40];
// let sum = 0;

// for (let i = 0; i < numbers.length; i++) {
//   sum = sum +  numbers[i];
// }

// console.log(sum);


// const input = require("fs").readFileSync(0, "utf8").trim();


// // Convert input to array of numbers
// // let arr = input.split(/\s+/).map(Number);

// // 👉 You can write your logic BELOW this line
// console.log(arr);





// const fs = require("fs");

// let str = fs.readFileSync(0, "utf8").trim();
// console.log(str);





// const fs = require("fs");

// // Read input from user
// const input = fs.readFileSync(0, "utf8").trim();

// // Convert input string to array
// let arr = input.split(/\s+/).map(Number);

// // Move zeros to end (in-place)
// let index = 0;

// for (let i = 0; i < arr.length; i++) {
//     if (arr[i] !== 0) {
//         arr[index] = arr[i];
//         index++;
//     }
// }

// while (index < arr.length) {
//     arr[index] = 0;
//     index++;
// }

// // Output result
// console.log(arr.join(" "));




let num = [10, 20, 30, 40];
let sum = 0;

for (let i of num) {
  sum = sum + i;
}

console.log(sum);
