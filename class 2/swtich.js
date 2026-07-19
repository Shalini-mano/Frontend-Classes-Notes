// switch case is used when we want to compare one value against muliple options

// // switch(expression) {
// case value1: 
// break}


let value = 1;

switch(value){
    case "1":
        console.log("excellent");
        break;
    case 2:
        console.log("GOOD");
        break;
    case 3:
        console.log("avg");
        break;
    default:
        console.log("fail")
}

let mobile = "oppo";
switch(mobile) {
    case "vivo":
    case "iphone":
    case "oppo":
        console.log("this is mobile");
        break
    default:
        console.log("unknows")
}



// only use switch when we have exact values, no conditions
// conditions if

let marks = 82;
if(marks >= 90){
    console.log("A")
} else if(marks >= 75){
    console.log("B")
} else {
    console.log("C")
}