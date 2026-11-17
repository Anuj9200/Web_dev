// For Loop
console.log("for loop ::");
for(let i=0; i<5; i++){
    console.log(i);
}

arr2 = [11, 22, 23, 44, 25, 6];

// for-of Loop ::
console.log("for-of loop ::");
for(let i of arr2){
    console.log(i);
}
// for-in Loop :: this will give index
console.log("for-in loop ::");
for(let i in arr2){
    console.log(i);
}

// While Loop
let i=0;
console.log("while loop ::");
while(i<10){
    console.log(i);
    i++;
}

// do-while Loop
let j=100;
console.log("do-while loop ::");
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
console.log(f && g);  // return empty string

let a = "rohit";
let b = null;
console.log(a && b);

let p = 1;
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