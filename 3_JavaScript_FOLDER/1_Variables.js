// Temporal Dead Zone :: 

console.log(name);


// Variable ko kaise bnate hai
let name = "Rohit";
let age = 20;
age = 30;

console.log(name, age);

const acc = 1234;
// acc = 23;  // here you cannot change the value of acc beacuse it is constant
console.log(acc);

// Old method of declaration
// var :: we can declare multiple times, ye sirf functional or global scope ka respect krta hai

var a = 10;
var a = 40;

if(true){
    var a = 22;
}

function fun(){
    var a = 45;
}
console.log(a);

// var let const

var x = 12;
// window mein add hota hai
// function scoped hota hai
// can be reinitialized



function ab(){
    let an = 383;
}

// TOPICS  :::::
//// Temporal Dead Zone :: utna area jitne mein js ko pta to hai ki variable exist krta hai but usko wo access nhi kr skta or reference area dega : TDZ BS (let or const) pr apply hota hai var pr nhi

// console.log(p);
// var p = 10;   // no error normal for var

// console.log(a);
// let a = 12;   // output :: reference Error

// let a;
// console.log(a);  // output :: undefined
// a= 12;


// Hoisting : Ek variable ko jab js mein bante hai to wo variable do hissso mein toot jata hai uska declare part upr chala jata hai and uska initialization part niche reh jata hai
// hoisting :: let, var, const teeno mein lgta hai but var normal chlega , lekin let bolta hai access krne ke liye iska initialize hona jroori hai isliye Reference Error Dega


// Hoisting in var
console.log(c);     // no error
// Jaise maine bnaya 
var c = 12; 
// var c = undefined    // ye upr chla jayega
// c = 12;              // ye whi rhega


// Hoisting in let  :: Isme error dega kyuki let bolta hai access krne ke liye iska initialize hona jroori hai isliye Reference Error Dega
console.log(d);

let d = 10;
// let d = undefined;  // ye upr jayega
// d = 12;             // ye whi rhega
