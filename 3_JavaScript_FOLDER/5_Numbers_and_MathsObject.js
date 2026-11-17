
// NUMBER :: 
let a = 10;
let b = 345.6821;

let c = b.toFixed(2);   // return string ::  this function convert Number into String at given decimal number
console.log(c);
console.log(typeof c);

console.log(b.toPrecision(3));
console.log(b.toPrecision(5));

console.log(b.toString());  // this function convert Number into String

/////////////////////////////////////////////////////
// > We can also create Number by using New keyword
let x = new Number(20);   // as a object

console.log(x);             
console.log(typeof x);      // type is object

// > Imporant point of creating Number by new keyword

let m = new Number(10);
let obj1 = {      // same as (let m = new Number(10))
    p : 10
};

let n = new Number(10);
let obj2 = {
    q : 10
};

console.log(m == n);    // false : because this is object, it checks the addresses of m and n (addess will be different) so it return FALSE.
console.log(obj1 == obj2);  // this is same as using new keyword


// > but if you do this : (NON-PRIMITIVE : REFERENCE KE BASIS PE COMPARE HOTE HAI)
m = n;   // this means m also refers n 
console.log(m == n); // so it will return true


// Comparing normal declaration and  declaration by using new keyword
console.log(Boolean(0));               // it will return false (0 is converted in boolean so (0 means false))            
console.log(Boolean(new Number(0)));   // it will return true beacause it return reference means (address of object)
console.log(Boolean({}));              // it will also return true beacause it return reference means (address of object(no matter it is empty))


/////////////////////////////////////////////////////
// MATH OBJECT :: 
console.log(Math.abs(-4));   // abs : absolute value 
console.log(Math.PI);
console.log(Math.LN10);      // LN : log 
console.log(Math.sqrt(64));
console.log(Math.ceil(2.3));   // 3
console.log(Math.floor(2.3));  // 2
console.log(Math.max(20, 30, 40, 50));
console.log(Math.min(20, 30, 40, 50));
console.log(Math.random())   // [0, 1) : generate no. between 0 to 1, where 0 included and 1 is not included


// FORMULA TO GENERATE ANY NUMBER :: Math.floor(Math.random()*(max-min+1)+min)
// Q : Generate no From (0 - 9)
console.log("Number from 0 - 9 : ");
console.log(Math.floor(Math.random()*10));

// Q : Generate no From (1 - 10)
console.log("Number from 1 - 10 : ");
console.log(Math.floor(Math.random()*10 + 1));
console.log(Math.ceil(Math.random()*10));

// Q : Generate no From (0 - 5)
console.log("Number from 0 - 5 : ");
console.log(Math.floor(Math.random()*6));

// Q : Generate no From (1 - 6)
console.log("Number from 1 - 6 : ");
console.log(Math.floor(Math.random()*6 + 1));
console.log(Math.ceil(Math.random()*6));


// Q : Generate no From (15 - 25)
console.log(Math.floor(Math.random()*11 + 15));
console.log(Math.ceil(Math.random()*11 + 14));



