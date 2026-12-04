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

