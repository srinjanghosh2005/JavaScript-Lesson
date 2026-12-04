let score = "33abc"

console.log(typeof score); // string
console.log(typeof (score)); // string

let valueInNumber = Number(score)
console.log(typeof valueInNumber);
console.log(valueInNumber);

// OUTPUT:
// number('33', '63')
// NaN => not a number('as45', '23es', undefined, string)
// 0(null, false)
// 1(true)

let isloggedIn = 1

let booleanIsLockedIn = Boolean(isloggedIn)
console.log(booleanIsLockedIn);
// true => 1, string
// false => 0, empty string

let someNumber = 33

let stringNumber = String(someNumber)
console.log(typeof stringNumber); // string
console.log(stringNumber); // "33"


//******************** Operations ********************

let value = 3
let negValue = -value
console.log(negValue); // -3

// console.log(2+2);
// console.log(2-2);
// console.log(2*2);
// console.log(2**2);
// console.log(3/2);

let str1 = "hello"
let str2 = " Srinjan"

let str3 = str1 + str2
console.log(str3); // hello Srinjan

console.log("1" + 2); // 12
console.log(1 + "2"); // 12
console.log("1" + 2 + 2); // 122
console.log(1 + 2 + "2"); // 32

console.log(true); // true
console.log(+true); // 1
console.log(+""); // 0
console.log(true+); // Error

let num1, num2, num3

num1 = num2 = num3 = 2 + 2

let gamecounter = 100
gamecounter++; // prefix and postfix operator
console.log(gamecounter); // 101