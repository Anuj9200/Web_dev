
//////// 12a : forEach()

let as = [11, 43, 40, 20, 2];

as.forEach(function(val){
    console.log(val);
})

//////// 12b : map : use when we have to create new array , according to previous array

let newas = as.map(function(val){
    return 12;
})
console.log(newas);


/////// 12c : filter

let ap = [1, 2, 3, 4, 5, 6, 7, 8];
let newap = ap.filter(function(val){
    if(val > 4) return true;
})

console.log(newap);

////// 











