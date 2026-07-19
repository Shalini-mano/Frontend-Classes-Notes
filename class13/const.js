const country = "india";
console.log(country);

// reassginemnet is not allowed
const PI = 3.14;
//PI = 974.788; //this is not allowed
console.log(PI)


// redeclaration is not allowed
const tax = 18;
//const tax = 25;
console.log(tax)

// const is the block scope
if(true){
    const company = "guvi";
    console.log(company)
}
//console.log(company); //outside of the block is not allowed


const GST = 18;
let amount = 1000;
let total = amount + (amount * GST / 100);
console.log(total)