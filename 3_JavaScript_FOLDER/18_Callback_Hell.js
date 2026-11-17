// Zomato Application 

setTimeout(() => {
    console.log("Step 1 completed");

    setTimeout(() => {
        console.log("Step 2 completed");

        setTimeout(() => {
            console.log("Step 3 completed");

            setTimeout(() => {
                console.log("Step 4 completed");
            }, 1000);

        }, 1000);

    }, 1000);

}, 1000);
console.log("Hello");


// callBack Hell :: Callback Hell occurs when multiple dependent asynchronous operations are nested inside one another, making the code difficult to read, understand, and maintain.
// Suppose tumhe ye kaam karne hain:
// 1. User ko login karna hai.
// 2. Login hone ke baad uski profile fetch karni hai.
// 3. Profile milne ke baad uske posts fetch karne hain.
// 4. Finally, posts display karni hain.

// function loginUser(callback) {
//     setTimeout(() => {
//         console.log("User logged in");
//         callback({ userId: 101 });
//     }, 1000);
// }

// function getProfile(user, callback) {
//     setTimeout(() => {
//         console.log("Profile fetched");
//         callback({ ...user, name: "Anuj" });
//     }, 1000);
// }

// function getPosts(user, callback) {
//     setTimeout(() => {
//         console.log("Posts fetched for " + user.name);
//         callback(["Post 1", "Post 2"]);
//     }, 1000);
// }

// loginUser((user) => {
//     getProfile(user, (profile) => {
//         getPosts(profile, (posts) => {
//             console.log(posts);
//         });
//     });
// });