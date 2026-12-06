// const tinderUser = new Object() =>singleton object
const tinderUser = {} // non-singleton object

tinderUser.id = "123abc"
tinderUser.name = "Sammy"
tinderUser.isLoggedIn = false

// console.log(tinderUser);

const regularUser = {
    email: "some@gmail.com",
    fullname: {
        userfullname: {
            firstname: "Srinjan",
            lastname: "Ghosh"
        }
    }
}

// console.log(regularUser.fullname?.userfullname.firstname); ? => to check if the fullname exist or not

const obj1 = {1: "a", 2: "b"}
const obj2 = {3: "a", 4: "b"}
const obj4 = {5: "a", 6: "b"}

// const obj3 = { obj1, obj2 } => not gonna work
// const obj3 = Object.assign({}, obj1, obj2, obj4) => will work

const obj3 = {...obj1, ...obj2}
console.log(obj3);

// object inside array
const users = [
    {
        id: 1,
        email: "h@gmail.com"
    },
    {
        id: 1,
        email: "h@gmail.com"
    },
    {
        id: 1,
        email: "h@gmail.com"
    },
]

users[1].email
console.log(tinderUser);

console.log(Object.keys(tinderUser));
console.log(Object.values(tinderUser));
console.log(Object.entries(tinderUser)); // key-value pair as array

console.log(tinderUser.hasOwnProperty('isLoggedIn')); // to check if the property is available or not => boolean result


// destructuring of object
const course = {
    coursename: "js in hindi",
    price: "999",
    courseInstructor: "hitesh"
}

// course.courseInstructor

const {courseInstructor: instructor} = course

// console.log(courseInstructor);
console.log(instructor);

// json structure
// {
//     "name": "srinjan",
//     "coursename": "js in hindi",
//     "price": "512"
// }

// [
//     {},
//     {},
//     {}
// ]
