// reverse... method used to reverss the order of elements in an array

let students = ["ram","venkat", "ravi"];
students.reverse();
console.log(students)

let songs = ['song 1', 'song 2', 'song3'];
songs.reverse();
console.log(songs)

let numbers = [1, 2, 3, 4, 5];
numbers.reverse();
console.log(numbers);

// sort method... sorts array elements alphabetically or numercially 
// 
let students1 = ["sai", "naresh", "venkat"];
students1.sort();
console.log(students1);

let numbers =[1, 20, 10, 2, 100, 30, 3, 300];
// numbers.sort((a, b) => a - b );
numbers.sort((a, b) => b - a)
console.log(numbers)


// fill method... fill all array elements with a static value

let attendance = ["", "", ""];
attendance.fill("Present");
console.log(attendance)

let seats = ["", "", ""];
seats.fill("booked");
console.log(seats);

let marks = [0, 0, 0, 0];
marks.fill(35);
console.log(marks)