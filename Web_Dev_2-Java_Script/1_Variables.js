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


