
console.log("Hello World Start");

const p1 = fetch("https://api.github.com/users/octocat");

// p1 resolves with a Response object
const p2 = p1.then((response) => {
    console.log("Response received:", response);

    if (!response.ok) {
        throw new Error(`HTTP Error: ${response.status}`);
    }

    return response.json();
});

// p2 resolves with the  parsed JSON data
p2.then((data) => { 
    console.log("User Data:", data);
    // const parent = document.getElementById("first");
    // const image = document.createElement('img');
    // image.src = data.avatar_url;

    // parent.append(image);
})
.catch((error) => {
    console.log("Error:", error.message);
});

console.log("Hello World End");



// Creating and consuming Promises
// const p1 = new Promise((resolve, reject) => {
//     let success = true;

//     if (success) {
//         resolve("Task completed successfully");
//     } else {
//         reject("Task failed");
//     }
// });

// p1.then(result => {
//     console.log(result);
// }).catch(error => {
//     console.log(error);
// });


// Handle Callback
function loginUser() {
    return new Promise((resolve) => {
        setTimeout(() => {
            console.log("User logged in");
            resolve({ userId: 101 });
        }, 1000);
    });
}

function getProfile(user) {
    return new Promise((resolve) => {
        setTimeout(() => {
            console.log("Profile fetched");
            resolve({ ...user, name: "Anuj" });
        }, 1000);
    });
}

function getPosts(user) {
    return new Promise((resolve) => {
        setTimeout(() => {
            console.log("Posts fetched for " + user.name);
            resolve(["Post 1", "Post 2"]);
        }, 1000);
    });
}

loginUser()
    .then((user) => getProfile(user))
    .then((profile) => getPosts(profile))
    .then((posts) => {
        console.log("Posts:", posts);
    })
    .catch((error) => {
        console.log("Error:", error);
    })
    .finally(() => {
        console.log("Process completed");
    });