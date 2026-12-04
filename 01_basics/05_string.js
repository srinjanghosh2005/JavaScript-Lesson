const name = "srinjan"
const repoCount = 50

// console.log(name + repoCount + "Value");

console.log(`hello my name is srinjan ${name} and my repo count is ${repoCount}`); // string interpolation

const gameName = new String('srin-jan-op')

console.log(gameName[0]);
console.log(gameName.__proto__);


console.log(gameName.length);
console.log(gameName.toUpperCase());
console.log(gameName.charAt(1));
console.log(gameName.indexOf('i'));

const newString = gameName.substring(0, 4) // cannot use negative value
console.log(newString);

const anotherString = gameName.slice(-8, 4)
console.log(anotherString);

const newStringOne = "   srinjan     "
console.log(newStringOne);
console.log(newStringOne.trim()); // to remove white space character

const url = "https://hitesh.com/hitesh%20choudhary"

console.log(url.replace('%20', '-'));
console.log(url.includes('hitesh'));

console.log(gameName.split('-'));
