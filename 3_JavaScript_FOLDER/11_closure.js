// Scope ans Closure , Higher Order Function

let a = 10;
const b = 20;

// if(true){
//     console.log(b);
// }


// function greet(){

//     function increment(){
//         console.log("i am increment")
//     }
//     return increment;
// }
// const count = greet();
// count(); 



///// CLosure ::  A closure is a function together with access to the variables from its outer lexical scope, even after the outer function has finished executing.

function create(){
    let count = 0;
    function increment(){
        count++;
        return count;
    }
    return increment;
}

const counter = create();
console.log(counter()); 
console.log(counter()); 
console.log(counter()); 
console.log(counter()); 











