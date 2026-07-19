// function without a name => anonymous function 


// function() {

// }

const greet = function() {
    console.log("hello")
}
greet()


// anonymous functionwith setTimout()... timers

setTimeout(function() {
    console.log("something")
}, 1000);


setInterval(function() {
    console.log("execute after 2 seconds")
}, 2000)