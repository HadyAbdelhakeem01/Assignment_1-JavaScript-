// 1 =>
// let num = "123";

// num = Number(num);

// console.log(num + 7);

////////////////////////////////////////////////////////////////////
//2=>

/*    let num = 0;

if (!num) {
    console.log("Invalid");
}
*/
/////////////////////////////////////////////////////////////
//3=>
// for (let i = 1; i <= 10; i++) {
//     if (i % 2 === 0) {
//         continue;
//     }

//     console.log(i);
// }
/////////////////////////////////////////////////////////////
//4=>
// let numbers = [1, 2, 3, 4, 5];

// let evenNumbers = numbers.filter(function (num) {
//     return num % 2 === 0;
// });

// console.log(evenNumbers);

//////////////////////////////////////////////////////////////
//5=>
// let arr1 = [1, 2, 3]
// let arr2 = [4, 5, 6];

// let mergedArray = [...arr1, ...arr2];

// console.log(mergedArray);
///////////////////////////////////////////////////////////////
//6=>
// let day = 2;

// switch (day) {
//     case 1:
//         console.log("Sunday");
//         break;
//     case 2:
//         console.log("Monday");
//         break;
//     case 3:
//         console.log("Tuesday");
//         break;
//     case 4:
//         console.log("Wednesday");
//         break;
//     case 5:
//         console.log("Thursday");
//         break;
//     case 6:
//         console.log("Friday");
//         break;
//     case 7:
//         console.log("Saturday");
//         break;
//     default:
//         console.log("Invalid day");
// }
///////////////////////////////////////////////////////////////
//7=>
// let words = ["a", "ab", "abc"];

// let lengths = words.map(function (word) {
//     return word.length;
// });

// console.log(lengths);
//////////////////////////////////////////////////////////////////
//8=>
// function checkNumber(num) {
//     if (num % 3 === 0 && num % 5 === 0) {
//         return "Divisible by both";
//     }
// }

// console.log(checkNumber(15));
//////////////////////////////////////////////////////////////
//9=>
// const square = (num) => {
//     return num * num;
// };

// console.log(square(5));
////////////////////////////////////////////////////////////////
//10=>
// let name = "John";
// let age = 25;

// console.log(name + " is " + age + " years old");
/////////////////////////////////////////////////////////////
//11=>
// function sumNumbers(...numbers) {
//     let sum = 0;

//     for (let i = 0; i < numbers.length; i++) {
//         sum += numbers[i];
//     }

//     return sum;
// }

// console.log(sumNumbers(1, 2, 3, 4, 5));
//12=>
// function getMessage() {
//     return new Promise(function (resolve) {
//         setTimeout(function () {
//             resolve("Success");
//         }, 3000);
//     });
// }

// getMessage().then(function (message) {
//     console.log(message);
// });
///////////////////////////////////////////////////////////////
//13=>
// function findLargest(numbers) {
//     let largest = numbers[0];

//     for (let i = 1; i < numbers.length; i++) {
//         if (numbers[i] > largest) {
//             largest = numbers[i];
//         }
//     }

//     return largest;
// }

// console.log(findLargest([1, 3, 7, 2, 4]));
/////////////////////////////////////////////////////////////
//14=>
// function getKeys(obj) {
//     return Object.keys(obj);
// }

// let person = {
//     name: "John",
//     age: 30
// };

// console.log(getKeys(person));
////////////////////////////////////////////////////////////////////
//15=>
// function splitWords(word) {
//     return word.split(" ");
// }

// console.log(splitWords("The quick brown fox"));
/////////////////////////////////////////////////////////////////////////////////

///////////////////////Essay///////////////////////////////////
//1=>
   
// (forEach)is used to loop through an array It runs a function for every item

// (for...of) is also used to loop through an array  It lets you use (break) and (continue)

// When to use them =>

// 1=> Use (forEach)for simple loops
// 2=> (for...of) when you want to stop or skip in the loop
///////////////////////////////////////////////////////////////////////////////////
//2=>
//Hoisting means JavaScript moves declarations to the top before the code runs
//console.log(name);
//var name = "John";
// Temporal Dead Zone (TDZ) is the time before a let or const variable is declared
// You cannot use the variable before its declaration
// console.log(age);
// let age = 20;
///////////////////////////////////////////////////////////////////////////////
//3=>
// (==) compares the values only. It can change the data type.
//(===) compares the value and the data type. It does not change the data type.
//////////////////////////////////////////////////////////////////////////////////////////
//4=>
//(try...catch) is used to handle errors in JavaScript.
// The code inside try runs first.
// If there is an error, the catch block runs.
// try {
//     console.log(x);
// } catch (error) {
//     console.log("Error");
// }
//It is important in async operations because it catches errors from async and await without stopping the program.
/////////////////////////////////////////////////////////////////////////////////////////////
//5=>
//Type conversion means changing a data type manually.
//Type coercion means JavaScript changes the data type automatically.
//Type conversion example==>
// let num = "10";
// let result = Number(num);
// console.log(result);
//Type coercion example==>
//console.log("10" * 2);

////////////////////////////////Bonus////////////////////////////////////
// var createCounter = function(init) {
//     let count = init;

//     return {
//         increment: function() {
//             count++;
//             return count;
//         },

//         decrement: function() {
//             count--;
//             return count;
//         },

//         reset: function() {
//             count = init;
//             return count;
//         }
//     };
    
// };