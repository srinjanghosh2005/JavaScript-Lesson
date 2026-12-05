let myDate = new Date()
console.log(myDate.toString());
// console.log(myDate.toISOString());
// console.log(myDate.toJSON()); 
console.log(myDate.toLocaleDateString()); // only date
console.log(myDate.toDateString()); // date only(with day)
console.log(myDate.toLocaleString()); // date and time
console.log(typeof myDate); // object

let myCreatedDate = new Date(2023, 0, 23) // 0=> january in js
console.log(myCreatedDate.toDateString());

let myCreatedDate1 = new Date(2023, 0, 23, 5, 3)
console.log(myCreatedDate1.toLocaleString());

let myCreatedDate2 = new Date("2023-01-14")
console.log(myCreatedDate2.toLocaleString()); // yyyy-mm-dd

let myCreatedDate3 = new Date("01-14-2023")
console.log(myCreatedDate3.toLocaleString()); // mm-dd-yyyy

let myTimeStamp = Date.now()
console.log(myTimeStamp);
console.log(myCreatedDate3.getTime()); // to comparing times in case of bookin, poll and quiz
console.log(Math.floor(Date.now()/1000)); // to get values in seconds

let newDate = new Date()
console.log(myDate.getMonth() +  1); // similarly getday etc


newDate.toLocaleString('default', {
    weekday: "long",
    // timeZone: ""
})