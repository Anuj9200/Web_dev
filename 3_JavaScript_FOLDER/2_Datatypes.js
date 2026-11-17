//  1 ::: Primitive DataType :: they are immutable

// String
let color = "Yellow";
let lastName = "Johnson";
let j = color;
console.log(color, lastName);
console.log(j);

// Number
let length = 16;
let weight = 7.5;
console.log(length, weight);

// BigInt
let x = 1234567890123456789012345n;
console.log(x);

// Boolean
let a = true;
let b = false;
console.log(a, b);

// Undefined
let p;
let q;
console.log(p, q);

// // Null
let e = null;
let f = null;
console.log(e, f);

// // Symbol -> Unique immutable value
// const m = Symbol();
// const n = Symbol();


// 2 :: Non-Primitive DataType :: They are mutable

// Array
let arr = [10, 20, 30, "Anuj", "Virat"];
console.log(arr);

// Object
let obj = {firstname:"Anuj", lastname:"Tiwari", Age:20};
console.log(obj);

// function

function add(){
    console.log("Hello");
}
add();




