

// // creating a promise
// const promise = new Promise((resolve, reject) => {
//     // no resole, no reject
// })

// console.log(promise)


// ex2 ;

const promise1 = new Promise((resolve, reject) => {

    let letsGOMovie = false;
    if (letsGOMovie) {
        resolve("wow finally we are going to movie")
    } else {
        reject("no we are not going")
    }
})

// .then
promise1
    .then((result) => {  //.then for the success case
        console.log(result)
    })

    .catch((error) => {  //catch for the rejected state
        console.log(error)
    })



    // login example

function loginUser(username, password){
    return new Promise((resolve, reject) => {

        // check the cred
        if(username === "admin" && password === "12345") {
            resolve("login successful")
        } else {
            reject("Invalid credentails")
        }
    })
}

loginUser("admin", "12345")
    .then((message) => {
        console.log(message)
    })
    .catch((error) => {
        console.log(error)
    })