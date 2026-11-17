// String

const str1 = "Anuj";

const str2 = "Anuj Tiwari";

// Modern method to initilize string :: can take multiple line string
const day = 18;
const str3 = `Anuj, how are you
where are you going
i am you big fan
virat is coming dehradun on ${day} april`;
console.log(str3);


//// 
const str = `Hello Anuj Tiwari Anuj Tiwari`;

console.log(str.length);
console.log(str[1]);

str[3] = 'r';   // this is not possible :: beacause string is immutable
console.log(str);

console.log(str.toUpperCase());
console.log(str.toLowerCase());
console.log(str);


//// Finding SubString :: 

console.log(str.indexOf('nu'));
console.log(str.indexOf('NU')); // this will return -1 beacause NU is not in string

console.log(str.lastIndexOf('nu'));

console.log(str.includes('nu'));  // it will return trur if nu is present in str
console.log(str.includes('np'));

console.log(str.charAt(2));

//// Extracting Substrings ::

// slice
console.log(str.slice(2, 9));   // index 2 is included 9 is not 
console.log(str.slice(3));      // return str from 3 to last : llo Anu

console.log(str.slice(-4));     // return str from -4 to last : wari
console.log(str.slice(-4, -2));  // -2 index is not included : wa

//Concatenate
let a = 'Hello';
let b = 'World';
let c = a + " " + b;
console.log(c);

console.log(24 + "hello"); 
console.log(a.concat(b)); 
console.log("Type is :: ")
console.log(typeof(24 + "hello"));

//replace and replaceAll
const str4 = `Hello Anuj Tiwari Anuj Tiwari`;

console.log(str4.replace("Anuj", "Sumit"));
console.log(str4.replaceAll("Anuj", "Sumit"));
console.log(str4);

//trim 
let str5 = "    Anuj Sumit Rishabh  ";
console.log(str5.trim());
console.log(str5.trimStart());
console.log(str5.trimEnd());


// split
let str6 = "Anuj Sumit Rishabh Amit";
let str7 = "Anuj,Sumit,Rishabh,Amit";
console.log(str6.split(' '));     // btana hai ki (where to split)
console.log(str7.split(','));
console.log(typeof(str7.split/(' ')));       // it become array (obejct)






