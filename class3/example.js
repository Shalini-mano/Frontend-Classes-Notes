
// // let calculateFare = function(distance, pricePerKm) {

// //     // base fare
// //     let baseFare = 25;

// //     // calcualte the total fare
// //     let totalFare = baseFare + (distance * pricePerKm);

// //     console.log("Distance", distance, "KM");
// //     console.log("Price per KM:", pricePerKm);
// //     console.log("Total Fare:", totalFare)
// // }

// // calculateFare(12, 15)

// // // Distance: 12 km 
// // // price per Km: 15
// // // Total Fare: 180


// // authentication module

// let authSystem = (function() {

//     let users = [
//         { username: "admin", password: "1234"},
//         { username: "manager", password: "5678"}
//     ]

//     // return the public methods

//     return {
//         // login method

//         login: function(username, password){
//             // find the matching user

//             let validUser = users.find(function(user){
//                 return (
//                     user.username === username && 
//                     user.password === password
//                 )
//             });

//             if(validUser){
//                 console.log("Login successful")
//             } else {
//                 console.log("invalid credentials")
//             }

//         }
//     }

// })();


// authSystem.login("admin", "1234")


let searchFile = function finder(files, target) {
    // loop thorugh files 
    for(let i = 0; i<files.length; i++){
        // check the file
        if(files[i] === target){
            return "File found"
        }
    }
    return "file is not found"
}

//files list
let files = [
    "sample.js",
    "example.js",
    "index.html"
]

console.log(searchFile(files, "index.html"))