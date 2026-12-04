const name = "srinjan"
const repoCount = 50

// console.log(name + repoCount + "Value");

console.log(`hello my name is srinjan ${name} and my repo count is ${repoCount}`); // string interpolation

const gameName = new String('srinjan-op')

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

