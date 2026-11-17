// let promises = new Promise((resolve, reject)=>{          // resolve and reject are callbacks provided by js
//     console.log("I am a promise");
//     resolve("solve");
//     // reject("Some error occured");
// });

// console.log(promises);

// function getData(dataId){
//     return new Promise((resolve, reject)=>{
//         setTimeout(()=>{
//             // console.log("data", dataId);
//             // resolve("success");
//             reject("Error");
//             // if(getNextData){
//             //     getNextData(); 
//             // }
//         }, 5000);
//     });
// }

// let val = getData(123);
// console.log(val);

// console.log(Promise);


///////////// .then() and .throw() ::  
 
let getpromise = ()=>{
    return new Promise((resolve, reject)=>{         
        console.log("I am a promise");
        resolve("solve");
        // reject("Some error occured");
    });
};

let promise = getpromise();

// promise.then((res) => {
//     console.log("Promise fulfilled", res);
// });

// promise.catch((err) => {
//     console.log("Promise Rejected", err);
// });

// promise.finally(() => {
//     console.log("Promise process completed");
// });


// Chaining ke saath :: Ismein hum ek connected Promise chain bana rahe hain.
// - .then() se returned Promise par .catch() lagta hai.
// - .catch() se returned Promise par .finally() lagta hai.
// - Agar .then() ke andar error aata hai, toh woh .catch() tak propagate ho sakta hai.

promise
    .then((res) => {
        console.log("Promise fulfilled", res);
    })
    .catch((err) => {
        console.log("Promise Rejected", err);
    })
    .finally(() => {
        console.log("Promise process completed");
    });

