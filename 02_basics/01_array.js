// let myArr = [0, 1, 2, 3, 4, 5, true, "srinjan"] => mix of datatypes possible
let myArr = [0, 1, 2, 3, 4, 5]
console.log(myArr[1]); // 1

const myHeros = ["shaktiman", "naagraj"]
const myArr2 = new Array(1, 2, 3, 4)

// Array methods

myArr.push(6)
console.log(myArr); // 0 1 2 3 4 5 6
myArr.pop() // 0 1 2 3 4 5

myArr.unshift(9) // add element at front
myArr.shift() // del element from front

console.log(myArr.includes(9)); // is 9 present? => boolean ans
console.log(myArr.indexOf(3)); 

const newArr = myArr.join()

console.log(myArr); // type array
console.log(newArr); // type string


// slice(doesn't manupulate), splice(manupulate original array)

console.log("A ", myArr); // A [0, 1, 2, 3, 4, 5]

const myn1 = myArr.slice(1, 3);

console.log(myn1); // [1, 2]
console.log("B ", myArr); // B [0, 1, 2, 3, 4, 5]


const myn2 = myArr.splice(1, 3);
console.log("C ", myArr); // C [0, 4, 5]
console.log(myn2); // [1, 2, 3]