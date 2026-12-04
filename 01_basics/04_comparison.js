console.log(2 > 1); // true

console.log("2" > 1); //true
console.log("02" > 1); // true

console.log(null > 0); // false
console.log(null == 0); // false
console.log(null >= 0); // true
// The reasonis that an equality check == and comparisons > < >= <= work differently.
// comparisions convert null to a number, treating it as 0. That's why [null >= 0] is true and [null > 0] is false.

// False for all cases in undefined
console.log(undefined == 0);
console.log(undefined > 0);
console.log(undefined < 0);



// ===(strict check => with datatype)
console.log('2' === 2); // false 