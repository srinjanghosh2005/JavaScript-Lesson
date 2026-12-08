const user = {
    username: "srinjan",
    price: 999,

    welcomeMessage: function() {
        // 'this' => to reference the current context
        console.log(`${this.username} , welcome to website`);
        // console.log(this);
    }
}

user.welcomeMessage() // srinjan , welcome to website
user.username = "sam"
user.welcomeMessage() // sam , welcome to website

console.log(this); // {} => empty object || Window => run in console


function chai(){
    let username = "hitesh"
    console.log(this.username); // undefined['this' woks inside object not inside function]
}
// chai()

const chai = function () {
    let username = "hitesh"
    console.log(this.username); // undefined for same previous reason
}


// Arrow function
const chai =  () => {
    let username = "hitesh"
    console.log(this.username); // undefined
    console.log(this); // {}
}
// chai()

// Explicit return
const addTwo = (num1, num2) => {
    return num1 + num2
}

// Implicit return
const addTwo = (num1, num2) => ( num1 + num2 )

// {} => have to write return keyword, () => donot need return keyword

const addTwo = (num1, num2) => ({username: "hitesh"})

console.log(addTwo(3, 4))