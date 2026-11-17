const now = new Date();

console.log(now);
console.log(typeof now);

console.log(now.toString());

console.log(now.toISOString());
console.log(now.toLocaleString());
console.log(now.toLocaleDateString());

console.log(now.getDay());     // 1 means moday , 2 means tuesday so on..
console.log(now.getDate());
console.log(now.getFullYear());
console.log(now.getHours());
console.log(now.getMonth());   // ye janauary - 0 , feb-1, mar-3 ,so on... , dec-11


// Create Own Date and Time

// days : Mon(1)-tue(2)-wed(3) (1-based)
// Month : jan(0)-feb(1)-mar(2) (0-based)

 
// year month date hours minute sec =ond millisecond
const a = new Date(2025,5,20,2,5,29,115);

console.log(a);    // Inconsistency occur because of reduction of 5 hour from given time
console.log(a.toString());   // consistent bacause it is converted into String


// NEW METHOD TO CREATE DATA(TIME) 

const b = Date.now();  // this will give current time and date in millisecond

console.log(b);     // this is in millisecond (of current time)

const c = new Date(b);
console.log(c.toString());       //  (current time)


// we can change when time counting starts 
console.log("First Date and time :: ")
const first = new Date(0);
console.log(first.toString());    // in year 1970





