function getUser() {
    return new Promise((resolve) => {
        setTimeout(() => {
            console.log("1. User fetched");
            resolve({ id: 101, name: "Anuj" });
        }, 1000);
    });
}

function getProfile(user) {
    return new Promise((resolve) => {
        setTimeout(() => {
            console.log("2. Profile fetched");
            resolve({ ...user, city: "Dehradun" });
        }, 1000);
    });
}

function getPosts(profile) {
    return new Promise((resolve) => {
        setTimeout(() => {
            console.log("3. Posts fetched for", profile.name);
            resolve(["Post 1", "Post 2"]);
        }, 1000);
    });
}

async function displayData() {
    try {
        const user = await getUser();
        const profile = await getProfile(user);
        const posts = await getPosts(profile);

        console.log("Final posts:", posts);
    } catch (error) {
        console.log("Error:", error);
    }
}

displayData();

 

// function getpromise() {
//     return Promise.resolve("Success");
// }

// async function handlePromise() {
//     try {
//         let res = await getpromise();

//         console.log("Promise fulfilled", res);

//         throw new Error("Something went wrong inside then!");

//     } catch (err) {
//         console.log("Promise Rejected", err.message);

//     } finally {
//         console.log("Promise process completed");
//     }
// }

// handlePromise();



//// IIFE :: Immediately Invoked Function Expression

(function(){
    console.log("lol LOL lol");
})();

// IIFE is used with async/await when we want to use await immediately without creating a separate named async function
(async () => {
    let result = await getData();
    console.log(result);
})();