const user = {
    username: "rohan",
    loginCount: 8,
    signedIn: true,

    getUserDetails: function(){
        //console.log("Got user details from database");
        // console.log(`Username: ${this.username}`);
        console.log(this); // whole object
    }

}


console.log(user.username) // rohan
console.log(user.getUserDetails()); // call the function
console.log(this); // {}


function User(username, loginCount, isLoggedIn){
    this.username = username;
    this.loginCount = loginCount;
    this.isLoggedIn = isLoggedIn

    this.greeting = function(){
        console.log(`Welcome ${this.username}`);
    }
    return this 
}

const userOne = new User("hitesh", 12, true)
const userTwo = new User("ChaiAurCode", 11, false) // new => so value not get overwritten
console.log(userOne.constructor); // [Function: user]
console.log(userTwo); // whole object