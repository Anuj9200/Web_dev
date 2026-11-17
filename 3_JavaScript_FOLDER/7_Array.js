///// 1 :: Array ::
let marks1 = 100;
let marks2 = 39;
let marks3 = 90;
let marks4 = 89;
let marks5 = 50;

let marks = [100, 39, 90, 89, 50];

console.log(marks);
console.log(marks.length);

// you can store different types of data in single Array

let arr = [100, 90, "Anuj", true];

console.log(arr);
console.log(arr[2]);    // Anuj

//    Q  ::>>  Array's are mutable ?? 
// Answer :: Yes Array's are mutable (All non-primitive data types are mutable)

arr[1] = 60;
console.log(arr);

// 2 : push() and pop() ::  We can  add and delete element at the end in Array

arr.push(40);
arr.push("Ramavati");
console.log(arr);

arr.pop();
console.log(arr);

// 3 : unshift() and shift :: We can  add and delete element at the starting of Array

arr.unshift(18);
arr.unshift(1);
console.log(arr);

arr.shift();
console.log(arr);

console.log(arr);


/// 4 ::  How to Iterate In Array

let arr2 = [18, 100, 60, 'Anuj', true, 40];
console.log("Array Elements are ::: ");
// for(let i=0; i<arr2.length; i++){
//     console.log(arr2[i]);
// }  
///// for of Loop ::
for(let i of arr2){
    console.log(i);
}

//// 5 ::  Copy Array in new Array :: Object(non-primitive) : copy by reference  but (by using spread operator we can copy by value)
// (This will be call by reference)

let arr3 = [98, 'ramesh', 60, 'Anuj', true, false];
let arr4 = arr3;
arr3.push(7);      // add 7 at the end of Array

// copy array by value :: (by using spread operator)
arr3 = [98, 'ramesh', 60, 'Anuj', true, false];
arr3.push(92);
let ak = [...arr3];

console.log(arr4);
console.log(ak);

// // 6 :: const in Array :: 

// const x = [18, 100, 60, 'ramesh', 60, 'Anuj'];
// // NOTE :: at time of declaration if const is use that means :: ( index will not change )
// x = ['rakesh', 70, 'Aman'];    // this is another (new object) : so index will change 

// console.log(x);   // THIS WILL GIVE ERROR 



//// 7 ::  Slicing and splice :: (NOTE :: in slice we also use const but not makes new object (index is not changing))

const arr5 = [98, 'ramesh', 60, 'Anuj', true, false];

console.log(arr5.slice(2, 4));      // 2 and 4 are starting ending index (2 included and 4 not included)

arr5.splice(1, 3);      // 1 is starting index and 3 is (element_count) for trim out from array
                        // it change original Array
console.log(arr5);

arr5.splice(1, 1, 'aman', 'shivam');    // index 1 se ek element trim kro fir us index se 'aman' and 'shivam' ko add krdo
console.log(arr5);


////// 8 a::  Merging Array :: using concat() :: this return new array
const a = ['ramesh', 60, 11];
const b = [40,50, 20];
const c = [3,'aman',4];

console.log(a.concat(b));
console.log(b.concat(a, c));

// 8 b:: Spread Operator :: another way to concatenate array
const d = [...a, ...b, ...c];
console.log(d);

///// 9 a :: CONVERT ARRAY TO STRING BY USING :: toString()
const names = ['Anuj', 2, 'Sumit', 'Rishah', 2, 10];
console.log("By Using tostring() Array is converted to string (INCLUDING ,");
console.log(names.toString());    // it convert array to string but ',' will be there

///// 9 b :: JOIN() ::  USE TO CONVERT ARRAY TO STRING : EXCLUDING ','
console.log(names.join(' '));  // SBHI ELEMENTS KE BEECH MEIN KYA RHEGA

///////// SIMPLE SEARCHING OF ELEMENTS OF ARRAY
console.log(names.indexOf(2));
console.log(names.lastIndexOf(2));
console.log(names.includes('aman'));   // present in array : true or false


////// 10 a ::  sort() : this functions treat elements as String (not like a number) . (EX. : '2', '10') SO it check 1st character 2 and 1 , after sorting :: output : (10, 2);
names.sort();   // this change the original Array
// names.reverse();  
console.log(names);

////// 10 b :: sort((a,b)=>a-b) (only for integer Array) :: if you want that sort() treat number as number not character
const numbers1 = [20, 30, 10, 2, 19, 49];
numbers1.sort((a,b)=>a-b);  // Ascending Order // LOGIC :: if a and b are two value taken from array ::> if (a-b = -ve) so order is (a,b) , if(a-b = +ve) so order is (b,a) 
console.log(numbers1); 
// example of sort((a,b)=>(a-b)):: 
// 1 :: let a = 20 , b = 30 
//      so, a - b = (20 - 30 = -10 (-ve) ) so order (20 , 30)

////// 10 c :: sort((a,b)=>b-a) :: In descending Order
const numbers2 = [20, 30, 10, 2, 19, 49];
numbers2.sort((a,b)=>b-a);  // descending Order
console.log(numbers2);
// example of sort((a,b)=>(b-a))::
// 2 :: let a = 30, b = 10
//      so, b-a = (10 - 30 = -20 (-ve) ) so order (30, 10)


//////// 11 :: Flat() : 

const nestedArray = [1, 2, [3, 4]];
const flattened = nestedArray.flat();

console.log(flattened);   // [1, 2, 3, 4]
console.log(nestedArray); // [1, 2, [3, 4]] (Original is unchanged)

const deeplyNested = [1, [2, [3, [4]]]];

// Go two levels deep
const flatTwoLevels = deeplyNested.flat(2);  
console.log(flatTwoLevels); // [1, 2, 3, [4]]  // only two level flatten that why nesting is remaining

// To flatten completely, no matter how deep, you can use Infinity.
const completelyFlat = deeplyNested.flat(Infinity);
console.log(completelyFlat); // [1, 2, 3, 4]


//////// 12 : forEach()

let as = [11, 43, 40, 20, 2];

as.forEach(function(val){
    console.log(val);
})

//////// 13 : map : use when we have to create new array , according to previous array

let newas = as.map(function(val){
    return 12;
})
console.log(newas);


/////// 14 : filter

let ap = [1, 2, 3, 4, 5, 6, 7, 8];
let newap = ap.filter(function(val){
    if(val > 4) return true;
})

console.log(newap);






