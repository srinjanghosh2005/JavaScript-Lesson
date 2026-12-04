// Primitive(call by value)

// 7 types : String, Number, Boolean, null, undefined, Symbol, BigInt

// Javascript is a dynamically typed language.
const score = 100
const scoreValue = 1000.3
const isLoggedIn = false
const outsideTemp = null
let userEmail;

const id = Symbol('123')
const anotherId = Symbol('123')

console.log(id === anotherId); // false

const bigNumber = 32421343143234n
console.log(typeof bigNumber); // bigint


// Rference(Non-primitive)

// Array, Objects, Functions

const heros = ["shaktiman", "naagraj", "doga"];
console.log(typeof heros); // object

let myObj={
    name: "Srinjan",
    age: 22,
}
console.log(typeof myObj); // object

const myFunction = function(){
    console.log("hello");
}
console.log(typeof myFunction); // (object)function

// for more details check ECMAScript



//***********************************************

// Stack(Primitive), Heap(Nn-Primitive)

let myYoutubeName = "unbotheredGuy"

let anotherName = myYoutubeName
anotherName ="kiloboom"

console.log(myYoutubeName); // older value
console.log(anotherName); // new value

// in this case copy will change(stack memory)

let userOne = {
    email: "user@gmail.com",
    upi: "user@axl"
}

let userTwo = userOne

userTwo.email = "sri@gmail.com"

console.log(userOne.email);
console.log(userTwo.email);

// email of both users will change as they are referencing same heap memory