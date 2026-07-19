// async await are used to work with promise in a simpeler and more readable way
// instead of using .then() and .catch we can use async and await 


// function login(callback) {
//     console.log("User logged In")
//     callback()

// }

// function getProducts(callback){
//     console.log("Products loaded");
//     callback()

// }

// function addToCart(callback){
//     console.log("Products added to Cart")
// }

// function makePayment(callback){
//     console.log("Payment successful")
// }


// login(function() {
//     getProducts(function() {
//         addToCart(function() {
//             makePayment(function() {
//                 console.log("Order completed successfully")
//             })
//         })
//     })
// })


// promise chaining

function login() {
    return Promise.resolve("User logged In")
}

function getProducts(){
      return Promise.resolve("Products loaded");
   
}

function addToCart(){
      return Promise.resolve("Products added to Cart")
}

function makePayment(){
      return Promise.resolve("Payment successful")
}


// promise chaining
// login()
//     .then(function(message) {
//         console.log(message);
//         return getProducts()
//     })
//     .then(function (message) {
//         console.log(message)
//         return addToCart()
//     })
//     .then(function (message) {
//         console.log(message);
//         return makePayment()
//     })
//     .then(function(message){
//         console.log(message);
//         console.log("Order completed")
//     })
//     .catch(function(error) {
//         console.log(error)
//     })


//async await

async function placeOrder() {
    let loginResult = await login();
    console.log(loginResult)
    let productResult = await getProducts();
    console.log(productResult)
    let cartResult = await addToCart();
    console.log(cartResult)
    let paymentResult = await makePayment();
    console.log(paymentResult)
    console.log("order completed")
}

placeOrder()


// callback => callback hell => promise => promise chaining => async await => fetch