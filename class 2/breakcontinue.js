
// break is used to stop the loop immediately and come out of the loop

for(let i =1 ; i<=5; i++){
    if(i === 3){
        break;
    }
    console.log(i)
}


let products = ["mouse", "keyboard", "laptop"];

for(let i = 0; i<products.length; i++){
    if(products[i] === "laptop") {
        console.log("laptops found");
        break; //stop searching
    }
}

// continue..is used to skip current iteartion nad move to next loop
for(let i =1 ; i<=5; i++){
    if(i === 3){
        continue; //skip 3
    }
    console.log(i)
}


let students = ["Venkat", "Absent", "ram", "Absent", "jack"];

for(let i = 0; i<students.length; i++){
    if(students[i] === "Absent"){
        continue; //skip absent students
    }
console.log("Present", students[i])
}
