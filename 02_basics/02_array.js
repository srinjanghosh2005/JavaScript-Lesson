const marvel_heros = ["thor", "Ironman", "spiderman"]
const dc_heros = ["superman", "flash", "batman"]

marvel_heros.push(dc_heros)

console.log(marvel_heros); // array inside array[not a good way]
console.log(marvel_heros[3][1]); // to access array element inside array of arrays

const allHeros = marvel_heros.concat(dc_heros)
console.log(allHeros); // same as before

const all_new_heros = [...marvel_heros, ...dc_heros]

console.log(all_new_heros); // get desired array(spread out values)

const another_array = [1, 2, 3, [4, 5, 6], 7, [6, 7, [4, 5]]]

const real_another_array = another_array.flat(Infinity) // spread the above array
console.log(real_another_array);



console.log(Array.isArray("srinjan")) // false
console.log(Array.from("srinjan")) // converted to array
console.log(Array.from({name: "srinjan"})) // interesting(empty array)

let score1 = 100
let score2 = 200
let score3 = 300

console.log(Array.of(score1, score2, score3)); // make new array with given elements