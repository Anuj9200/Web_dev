// For Loop
for(let i=0; i<10; i++){
    console.log(i);
}

// While Loop
let i=0;
while(i<10){
    console.log(i);
    i++;
}

// do-while Loop
let j=100;
do{
    console.log(j);
    j++;
}while(j<110);


// if else condition

let age = 15;

if(age >= 18){
    console.log("Eligible for Vote");
}
else{
    console.log("Eligible for Vote");
}


// && , || , !=

// && :: if first value is false, it will return the first value itself
    //   if first value is true, it will return second value
console.log(true && true);
console.log(true && false);
console.log(false && false);
console.log(false && true);
let g = "";
let f = null;
console.log(g && f);  // return empty string

let a = "rohit";
let b = null;
console.log(a && b);

let p = 0;
let q = 20;
console.log(p && q);

// || :: if first value is True, it will return the first value itself
    //   if first value is False, it will return second value
console.log(true || true);
console.log(true || false);
console.log(false || false);
console.log(false || true);

let x = "";
let y = 1;
console.log(x || y);

let m = 0;
let n = 10;
console.log(m || n);

// != :: 

console.log(5 != 5);