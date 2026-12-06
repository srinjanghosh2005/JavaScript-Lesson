// singleton
// Object.create

// object literals => not a singleton
// constructors => singleton

const mySym = Symbol("key1")

const JsUser = {
    name: "Srinjan",
    "full name": "Srinjan Ghosh",
    [mySym]: "mykey1",
    age: 21,
    location: "Kolkata",
    email: "srinjan@google.com",
    isLoggedIn: false,
    lastLoginDays: ["Monday", "Saturday"]
}

// accessing keys[different methods]
console.log(JsUser.email)
console.log(JsUser["email"])
console.log(JsUser["full name"])
console.log(JsUser[mySym]) // to print symbol key

JsUser.email = "srinjan@chatgpt.com"
// Object.freeze(JsUser) // value not gonna propagate furthur[freezes]
JsUser.email = "srinjan@microsoft.com"
// console.log(JsUser);


JsUser.greeting = function(){
    console.log("Hello JS user");
}
console.log(JsUser.greeting());

JsUser.greetingTwo = function(){
    console.log(`Hello JS user, ${this.name}`); // this => referenecing obj
}
console.log(JsUser.greetingTwo());