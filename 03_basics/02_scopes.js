// var c = 300 [global scope]
let a = 300
if (true) {
    // block scope
    let a = 10
    const b = 20
    //c = 30
    console.log("INNER: ", a); // 10
    
}

// console.log(a); // 300
// console.log(b);

// don't use var => widely spread scope
// console.log(c); // 30[due to var]


function one(){
    const username = "hitesh"

    function two(){
        const website = "youtube"
        console.log(username);
    }
    // console.log(website); => cannot be accessed bcs of local scope of variable

     two()

}

one() // hitesh


if (true) {
    const username = "hitesh"
    if (username === "hitesh") {
        const website = " youtube"
        console.log(username + website);
    }
    // console.log(website); => not accessed
}

// console.log(username); => not accessed


// ***************** interesting ******************

console.log(addone(5)) // 6

function addone(num){
    return num + 1
}


addTwo(5) // Error!! => Hoisting

const addTwo = function(num){
    return num + 2
}