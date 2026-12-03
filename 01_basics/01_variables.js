const accountId = 144553
let accounEmail = "srin@gmail.com"
var accounPassword = "12345"
accountCity = "Jaipur"
let accountState; // output as 'undefined'

// accountId = 2  (not allowed --> const)

accounEmail = "hs@gmail.com"
accounPassword = "39864"
accountCity = "Kolkata"

console.log(accountId);

/*
Prefer not to use var
because of issue in block scope and functional scope
*/

// Shows output in tabular format
console.table([accountId, accounEmail, accounPassword, accountCity, accountState])