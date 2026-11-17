// Operators ::
///// 1 :: Unary Operator :: 
let num = 5;
console.log(--num);
console.log(num++);

///// 2 :: Binary Operator :: 
// 1 : Arithmetic Operator

// console.log(2+5);
// console.log(2-5);
// console.log(2*5);
// console.log(2/5);
// console.log(2%5);
// console.log(2**5);

// // 2 : Assignment Operator 

// // 3 : COmparision Operator 

// let x = 4;
// let y = 8;

// console.log(x>y);
// console.log(x<y);
// console.log(x>=y);
// console.log(x!=y);
// console.log(x==y);
// console.log(x===y);

/////// Conditional Statement ::

// if
// if-else
// if-elseif-else

////// 3 :: ternary operator ::
let age = 19;
(age>18)? console.log("adult") : console.log("not adult");

////////  Type Conversion ::

// 1:> String to Number

let z = "120";
let y = "a";

let a = Number(z);
let b = Number(y);

console.log(typeof a);
console.log(a); 

console.log(typeof b);
console.log(b);  // NaN : Not a Number, but it's type id 'number'
console.log(typeof NaN);

// Compare number and String

console.log(20 == "20");  // yes kyuki string number mein convert ho jata comparision ke liye
console.log(20 == "30")   // false kyuki convert hone ke baad bhi same nhi hai 

// isme phele data type check krega fir value dekhega
console.log(20 === "20");


// 2:> Boolean to Number

let p = true;
let q = false;

console.log(Number(p));
console.log(Number(q));


//// 3:> Number to String

let r = 10;
let s = String(r);

console.log(r);
console.log(s);

console.log(typeof r);
console.log(typeof s);


//// 4:>  Float Addition ::

let k = 3.1;
let g = 2.2;
let f = k + g;
console.log(f);
console.log(f.toFixed(2) == 5.30);
console.log(f.toFixed(1));


// //  Imporatnt Points/ Rule ::

// 1 : null is loosely equal to undefined only
console.log(null == undefined);     // true
console.log(null === undefined);    // false
console.log(null == 0);
console.log(null == "");
console.log(null == true);

// 2 : >, <, <=, >=  (null -> number)  
console.log(null >= 0);     // null equivalent to 0
console.log(null <= 0);
console.log(null >= undefined);  // undefined equivalent to NaN
console.log(undefined >= 0);

// 3 :> compare Strings
console.log("Rohit" > "Ramesh");
console.log("Anuj" >= "Anuj");
console.log("Romia" < "Romiaa");

// 4 :> NaN vs NaN

console.log(NaN == NaN);
console.log(NaN === NaN);















