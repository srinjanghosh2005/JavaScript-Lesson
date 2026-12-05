const score = 400
console.log(score); // 400

const balance = new Number(100)
console.log(balance); // [Number: 100]

console.log(balance.toString()); // 100(converted to string)
console.log(balance.toString().length);
console.log(balance.toFixed(2)); // upto 2 precision values

const otherNumber = 23.8966

console.log(otherNumber.toPrecision(3)); // 23.9

const hundreds = 1000000
console.log(hundreds.toLocaleString()); // 1,000,000(US standard)
console.log(hundreds.toLocaleString(' en-IN')); // indian number system

// ******************* Maths ***********************

console.log(Math); // object
console.log(Math.abs(-3)); // 3
console.log(Math.round(4.3)); 
console.log(Math.ceil(5.3)); // 6
