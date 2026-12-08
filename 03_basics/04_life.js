// Immediately Invoked Function Expressions (IIFE) => to resolve the global pollution of variable


// named IIFE
(function chai(){
    console.log(`DB CONNECTED`);
})();

// unnamed IIFE
( (name) => {
    console.log(`DB CONNECTED TWO ${name}`);
} )('hitesh')
